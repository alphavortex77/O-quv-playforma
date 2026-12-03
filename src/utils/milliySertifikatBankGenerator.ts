import { LANGUAGE_PACKS, type LanguagePack } from "../data/msLanguagesData";
import { MILLIY_SERTIFIKAT_MODULES } from "../data/milliySertifikat";
import {
  SUBJECT_CONCEPT_BANKS,
  type ConceptTuple,
  type SubjectConceptBank,
} from "../data/msSubjectsData";
import type { CategoryId, Question } from "../types/quiz";
import { mulberry32, shuffleArray } from "./quizEngine";

export const MILLIY_SERTIFIKAT_BANK_SIZE = 500;
export const MILLIY_SERTIFIKAT_SESSION_SIZE = 100;

const BANK_CACHE = new Map<string, Question[]>();

function hashModuleId(id: string): number {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function buildQuestion(params: {
  id: string;
  moduleId: string;
  cat: CategoryId;
  principle: string;
  stem: string;
  correct: string;
  distractors: [string, string, string];
  explanation: string;
  rng: () => number;
}): Question {
  const { id, moduleId, cat, principle, stem, correct, distractors, explanation, rng } = params;
  const rawOptions = [correct, distractors[0], distractors[1], distractors[2]];
  const order = shuffleArray([0, 1, 2, 3], rng);
  const options = order.map((i) => rawOptions[i]) as [string, string, string, string];
  const correctIdx = order.indexOf(0) as 0 | 1 | 2 | 3;

  const rationales = options.map((opt, idx) =>
    idx === correctIdx
      ? `To‘g‘ri javob: «${opt}». ${explanation}`
      : `Noto‘g‘ri variant («${opt}»): ${principle} talabiga mos kelmaydi.`
  ) as [string, string, string, string];

  return {
    id,
    cat,
    difficulty: "advanced",
    principle,
    q: stem,
    a: options,
    c: correctIdx,
    explanation,
    rationales,
    source: "milliy-sertifikat",
    sertifikatModuleId: moduleId,
  };
}

function pickUniqueDistractors(
  pool: readonly string[],
  exclude: string,
  fallbackPrefix: string,
  rng: () => number
): [string, string, string] {
  const cleanExclude = exclude.trim().toLowerCase();
  const candidates = shuffleArray(
    Array.from(new Set(pool.map((s) => s.trim()))).filter(
      (s) => s.length > 0 && s.toLowerCase() !== cleanExclude
    ),
    rng
  );
  const out: string[] = candidates.slice(0, 3);
  let k = 1;
  while (out.length < 3) {
    const filler = `${fallbackPrefix} (${k++}-variant)`;
    if (filler.toLowerCase() !== cleanExclude && !out.includes(filler)) {
      out.push(filler);
    }
  }
  return [out[0], out[1], out[2]];
}

function tokenizeContextString(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-zа-яё0-9‘'’\-]+/gi, " ")
      .split(/\s+/)
      .filter((t) => t.length >= 3)
  );
}

/**
 * Selects distractors partially connected to the question stem (same branch/POS, shared tokens,
 * and close text length) so options cannot be trivially eliminated without domain knowledge.
 */
function pickContextLinkedDistractors<T>(
  items: readonly T[],
  getValue: (item: T) => string,
  sameGroup: (item: T) => boolean,
  excludeValue: string,
  fallbackPrefix: string,
  rng: () => number
): [string, string, string] {
  const cleanExclude = excludeValue.trim().toLowerCase();
  const targetLen = cleanExclude.length;
  const targetHasParen = /\([^)]*\)/.test(excludeValue);
  const targetTokens = tokenizeContextString(excludeValue);

  const uniqueMap = new Map<string, { val: string; score: number }>();
  for (const item of items) {
    const val = getValue(item).trim();
    const key = val.toLowerCase();
    if (!val || key === cleanExclude) continue;

    const candTokens = tokenizeContextString(val);
    let overlap = 0;
    for (const tok of candTokens) {
      if (targetTokens.has(tok)) overlap++;
    }
    const candHasParen = /\([^)]*\)/.test(val);
    const parenScore = candHasParen === targetHasParen ? 22 : -40;
    const minLen = Math.max(1, Math.min(key.length, targetLen));
    const maxLen = Math.max(key.length, targetLen);
    const lenDiff = Math.abs(key.length - targetLen);
    const ratioPenalty =
      maxLen / minLen > 1.55 && lenDiff > 18
        ? -55
        : maxLen / minLen > 1.32 && lenDiff > 12
          ? -24
          : 0;
    const lenProximity = Math.max(0, 18 - Math.floor(lenDiff / 3));
    const score =
      (sameGroup(item) ? 24 : 0) +
      overlap * 8 +
      lenProximity +
      parenScore +
      ratioPenalty +
      rng() * 3;
    const prev = uniqueMap.get(key);
    if (!prev || score > prev.score) {
      uniqueMap.set(key, { val, score });
    }
  }

  const ranked = Array.from(uniqueMap.values())
    .sort((a, b) => b.score - a.score)
    .map((x) => x.val);

  const topPool = ranked.slice(0, Math.min(ranked.length, 4));
  const picked = shuffleArray(topPool, rng).slice(0, 3);
  for (const cand of ranked) {
    if (picked.length === 3) break;
    if (!picked.includes(cand)) picked.push(cand);
  }
  let k = 1;
  while (picked.length < 3) {
    const filler = `${fallbackPrefix} (${k++}-variant)`;
    if (filler.toLowerCase() !== cleanExclude && !picked.includes(filler)) {
      picked.push(filler);
    }
  }
  return [picked[0], picked[1], picked[2]];
}

function pickNumericDistractors(
  correctNum: number,
  offsets: readonly number[],
  unit = "",
  decimals = 0
): [string, string, string] {
  const fmt = (n: number) => {
    const val = decimals > 0 ? n.toFixed(decimals) : String(Math.round(n));
    return unit ? `${val} ${unit}` : val;
  };
  const correctStr = fmt(correctNum);
  const res: string[] = [];
  for (const off of offsets) {
    const candidateNum = correctNum + off;
    if (candidateNum < 0 && correctNum >= 0) continue;
    const str = fmt(candidateNum);
    if (str !== correctStr && !res.includes(str)) {
      res.push(str);
    }
    if (res.length === 3) break;
  }
  let bump = 1;
  while (res.length < 3) {
    const str = fmt(correctNum + bump * (decimals > 0 ? 1.5 : 3));
    bump++;
    if (str !== correctStr && !res.includes(str)) {
      res.push(str);
    }
  }
  return [res[0], res[1], res[2]];
}

interface RawStemSpec {
  principle: string;
  stem: string;
  correct: string;
  distractors: [string, string, string];
  explanation: string;
}

function pushConceptQuestions(
  bank: SubjectConceptBank,
  rng: () => number,
  pushSpec: (spec: RawStemSpec) => void
) {
  const concepts = bank.concepts;
  const terms = concepts.map((c) => c[0]);
  const defs = concepts.map((c) => c[1]);
  const facts = concepts.map((c) => c[2]);
  const branches = Array.from(new Set(concepts.map((c) => c[3])));
  const contexts = concepts.map((c) => c[4]);

  // 1. Definition -> Term (branch-linked + token-similar distractors)
  for (const [term, def, fact, branch] of concepts) {
    pushSpec({
      principle: `${bank.subjectName} · ${branch}`,
      stem: `«${def}» — ushbu ta’rif ${bank.subjectName} fanidagi qaysi tushunchaga tegishli?`,
      correct: term,
      distractors: pickContextLinkedDistractors(
        concepts,
        (c) => c[0],
        (c) => c[3] === branch,
        term,
        "Boshqa tushuncha",
        rng
      ),
      explanation: `${term}: ${def}. ${fact}.`,
    });
  }

  // 2. Term -> Definition (branch-linked definitions)
  for (const [term, def, , branch] of concepts) {
    pushSpec({
      principle: `${bank.subjectName} · ${branch}`,
      stem: `«${term}» tushunchasining ${bank.subjectName} fanidagi asosiy mazmuni qaysi javobda to‘g‘ri berilgan?`,
      correct: def,
      distractors: pickContextLinkedDistractors(
        concepts,
        (c) => c[1],
        (c) => c[3] === branch,
        def,
        "Muqobil ta’rif",
        rng
      ),
      explanation: `${term} — ${def}.`,
    });
  }

  // 3. Fact -> Term (branch-linked terms)
  for (const [term, , fact, branch] of concepts) {
    pushSpec({
      principle: `${bank.subjectName} · ${branch}`,
      stem: `«${fact}» — mazkur ilmiy ma’lumot qaysi tushuncha yoki mavzuga taalluqli?`,
      correct: term,
      distractors: pickContextLinkedDistractors(
        concepts,
        (c) => c[0],
        (c) => c[3] === branch,
        term,
        "Tegishli emas",
        rng
      ),
      explanation: `Bu qoida «${term}» mavzusiga tegishli: ${fact}.`,
    });
  }

  // 4. Term -> Fact (branch-linked facts)
  for (const [term, def, fact, branch] of concepts) {
    pushSpec({
      principle: `${bank.subjectName} · ${branch}`,
      stem: `«${term}» mavzusi bo‘yicha quyidagi qaysi ilmiy fikr to‘g‘ri hisoblanadi?`,
      correct: fact,
      distractors: pickContextLinkedDistractors(
        concepts,
        (c) => c[2],
        (c) => c[3] === branch,
        fact,
        "Noto‘g‘ri xulosa",
        rng
      ),
      explanation: `${term} (${def}) bo‘yicha to‘g‘ri fakt: ${fact}.`,
    });
  }

  // 5. Context -> Term
  for (const [term, def, , branch, context] of concepts) {
    pushSpec({
      principle: `${bank.subjectName} · ${branch}`,
      stem: `${bank.subjectName} fanida «${context}» jarayoni yoki hodisasi birinchi navbatda qaysi tushuncha orqali izohlanadi?`,
      correct: term,
      distractors: pickContextLinkedDistractors(
        concepts,
        (c) => c[0],
        (c) => c[3] === branch,
        term,
        "Boshqa atama",
        rng
      ),
      explanation: `«${context}» yo‘nalishi «${term}» (${def}) bilan izohlanadi.`,
    });
  }

  // 6. Term -> Branch / Direction (when >= 4 distinct branches exist)
  if (branches.length >= 4) {
    for (const [term, def, , branch] of concepts) {
      pushSpec({
        principle: `${bank.subjectName} · Bo‘limlar tasnifi`,
        stem: `«${term}» (${def}) asosan ${bank.subjectName}ning qaysi bo‘limida o‘rganiladi?`,
        correct: branch,
        distractors: pickUniqueDistractors(branches, branch, "Boshqa bo‘lim", rng),
        explanation: `«${term}» tushunchasi «${branch}» bo‘limining asosiy mavzularidan biridir.`,
      });
    }
  }

  // 7. Pairwise comparative distinctions
  for (let i = 0; i < concepts.length; i++) {
    for (let j = 0; j < concepts.length; j++) {
      if (i === j) continue;
      const [tA, dA, , bA, ctxA] = concepts[i];
      const [tB, dB, , , ctxB] = concepts[j];
      if (ctxA === ctxB) continue;
      if (/\([^)]*\)/.test(tA) !== /\([^)]*\)/.test(tB)) continue;
      const minLen = Math.max(1, Math.min(tA.length, tB.length));
      const maxLen = Math.max(tA.length, tB.length);
      if (maxLen / minLen > 2.2) continue;
      const extraD = pickContextLinkedDistractors(
        concepts.filter((c) => c[0] !== tB),
        (c) => c[0],
        (c) => c[3] === bA,
        tA,
        "Uchinchi tushuncha",
        rng
      );
      pushSpec({
        principle: `${bank.subjectName} · Qiyosiy tahlil`,
        stem: `«${tA}» va «${tB}» tushunchalarini solishtirganda, «${ctxA}» hamda «${dA}» xususiyati qaysi biriga xos?`,
        correct: tA,
        distractors: [tB, extraD[0], extraD[1]],
        explanation: `«${ctxA}» va «${dA}» tushunchasi «${tA}»ga xos; «${tB}» esa «${dB}»ni bildiradi.`,
      });
    }
  }

  // Extra context -> fact matching as fallback
  for (const [term, , fact, branch, context] of concepts) {
    pushSpec({
      principle: `${bank.subjectName} · ${branch}`,
      stem: `«${context}» masalasini tahlil qilishda qaysi ilmiy asosga tayaniladi?`,
      correct: `${term}: ${fact}`,
      distractors: pickContextLinkedDistractors(
        concepts.filter((c) => c[0] !== term),
        (c) => `${c[0]}: ${c[2]}`,
        (c) => c[3] === branch,
        `${term}: ${fact}`,
        "Boshqa qonuniyat",
        rng
      ),
      explanation: `«${context}» holatida ${term} — ${fact}.`,
    });
  }
  void terms;
  void defs;
  void facts;
  void contexts;
}

function generateDomainAppliedSpecs(
  moduleId: string,
  rng: () => number
): RawStemSpec[] {
  const specs: RawStemSpec[] = [];

  if (moduleId === "cert-sub-matematika") {
    // 1. Linear equations: ax + b = c
    for (let a = 2; a <= 11; a++) {
      for (let x = 2; x <= 14; x++) {
        const b = (a * 3 + x) % 19 + 1;
        const c = a * x + b;
        specs.push({
          principle: "Chiziqli tenglama",
          stem: `${a}x + ${b} = ${c} chiziqli tenglamaning ildizini toping:`,
          correct: `x = ${x}`,
          distractors: pickNumericDistractors(x, [-2, 1, 3], "").map((v) => `x = ${v}`) as [string, string, string],
          explanation: `${a}x = ${c} - ${b} = ${c - b} => x = ${c - b} / ${a} = ${x}.`,
        });
      }
    }
    // 2. Quadratic equations with known roots (r1 < r2)
    for (let r1 = 1; r1 <= 10; r1++) {
      for (let r2 = r1 + 1; r2 <= 14; r2++) {
        const p = r1 + r2;
        const q = r1 * r2;
        specs.push({
          principle: "Kvadrat tenglama · Viyet",
          stem: `x² − ${p}x + ${q} = 0 kvadrat tenglamaning katta ildizi va kichik ildizi ayirmasini toping:`,
          correct: String(r2 - r1),
          distractors: pickNumericDistractors(r2 - r1, [-1, 2, 4]),
          explanation: `Tenglamaning ildizlari ${r1} va ${r2} (${r1}+${r2}=${p}, ${r1}·${r2}=${q}); ayirmasi ${r2 - r1}.`,
        });
      }
    }
    // 3. Arithmetic progression
    for (let a1 = 2; a1 <= 15; a1++) {
      for (let d = 2; d <= 9; d++) {
        const n = (a1 + d) % 7 + 5;
        const an = a1 + (n - 1) * d;
        specs.push({
          principle: "Arifmetik progressiya",
          stem: `Birinchi hadi a₁ = ${a1} va ayirmasi d = ${d} bo‘lgan arifmetik progressiyaning ${n}-hadini toping:`,
          correct: String(an),
          distractors: pickNumericDistractors(an, [-d, d, 2 * d - 1]),
          explanation: `aₙ = a₁ + (n - 1)d = ${a1} + ${n - 1}·${d} = ${an}.`,
        });
      }
    }
    // 4. Derivative value f'(x0) for f(x) = a*x^2 + b*x
    for (let a = 1; a <= 8; a++) {
      for (let b = 2; b <= 11; b++) {
        const x0 = (a + b) % 5 + 2;
        const val = 2 * a * x0 + b;
        specs.push({
          principle: "Matematik analiz · Hosila",
          stem: `f(x) = ${a}x² + ${b}x + 7 funksiyaning x₀ = ${x0} nuqtadagi hosilasi f'(${x0}) nechaga teng?`,
          correct: String(val),
          distractors: pickNumericDistractors(val, [-a, b, 2 * a]),
          explanation: `f'(x) = ${2 * a}x + ${b}, shuning uchun f'(${x0}) = ${2 * a}·${x0} + ${b} = ${val}.`,
        });
      }
    }
    // 5. Combinatorics C(n, 2)
    for (let n = 5; n <= 35; n++) {
      const comb = (n * (n - 1)) / 2;
      specs.push({
        principle: "Kombinatorika",
        stem: `${n} nafar talabadan 2 nafar vakilni necha xil usulda tanlash mumkin (C(${n}, 2))?`,
        correct: String(comb),
        distractors: pickNumericDistractors(comb, [n, -n + 2, 2 * n]),
        explanation: `C(${n}, 2) = ${n}·${n - 1}/2 = ${comb}.`,
      });
    }
  } else if (moduleId === "cert-sub-fizika") {
    // 1. Accelerated motion v = v0 + at & s = v0*t + a*t^2/2
    for (let v0 = 4; v0 <= 20; v0 += 2) {
      for (let a = 2; a <= 10; a += 2) {
        for (let t = 2; t <= 10; t += 2) {
          const s = v0 * t + (a * t * t) / 2;
          specs.push({
            principle: "Kinematika",
            stem: `Boshlang‘ich tezligi v₀ = ${v0} m/s bo‘lgan jism a = ${a} m/s² tezlanish bilan t = ${t} s harakatlandi. Bosib o‘tilgan yo‘lni toping:`,
            correct: `${s} m`,
            distractors: pickNumericDistractors(s, [-v0 * 2, a * t, 20], "m"),
            explanation: `s = v₀t + at²/2 = ${v0}·${t} + ${a}·${t * t}/2 = ${s} m.`,
          });
        }
      }
    }
    // 2. Ohm's law & electrical power P = U^2 / R or P = U * I
    for (let r = 2; r <= 12; r++) {
      for (let i = 2; i <= 10; i++) {
        const u = i * r;
        const p = u * i;
        specs.push({
          principle: "Elektrodinamika · Quvvat",
          stem: `Qarshiligi R = ${r} Ω bo‘lgan rezistordan I = ${i} A tok o‘tmoqda. Undagi kuchlanish va ajraladigan quvvat juftligini toping:`,
          correct: `${u} V va ${p} W`,
          distractors: [
            `${u + r} V va ${p} W`,
            `${u} V va ${p + i * 5} W`,
            `${Math.max(1, u - i)} V va ${Math.max(2, p - r * 3)} W`,
          ],
          explanation: `U = IR = ${i}·${r} = ${u} V; quvvat P = UI = ${u}·${i} = ${p} W.`,
        });
      }
    }
    // 3. Kinetic energy E = m*v^2 / 2
    for (let m = 2; m <= 16; m += 2) {
      for (let v = 4; v <= 20; v += 2) {
        const ek = (m * v * v) / 2;
        specs.push({
          principle: "Mexanik energiya",
          stem: `Massasi m = ${m} kg bo‘lgan jism v = ${v} m/s tezlik bilan harakatlanmoqda. Uning kinetik energiyasi nechaga teng?`,
          correct: `${ek} J`,
          distractors: pickNumericDistractors(ek, [-m * v, m * v, ek > 50 ? 40 : 12], "J"),
          explanation: `Eₖ = mv²/2 = ${m}·${v}²/2 = ${ek} J.`,
        });
      }
    }
    // 4. Archimedes force (g = 10 m/s^2, rho = 1000 kg/m^3)
    for (let dm3 = 2; dm3 <= 40; dm3++) {
      const f = dm3 * 10;
      specs.push({
        principle: "Gidrostatika · Arximed",
        stem: `Hajmi V = ${dm3} dm³ (litr) bo‘lgan jism suvga (ρ = 1000 kg/m³) to‘liq botirildi. Unga ta’sir etuvchi Arximed kuchini toping (g = 10 m/s²):`,
        correct: `${f} N`,
        distractors: pickNumericDistractors(f, [-10, 10, 25], "N"),
        explanation: `${dm3} dm³ = ${dm3 * 0.001} m³; Fₐ = ρgV = 1000·10·${dm3 / 1000} = ${f} N.`,
      });
    }
  } else if (moduleId === "cert-sub-kimyo") {
    // 1. Alkane molar mass & hydrogen count
    for (let n = 1; n <= 20; n++) {
      const h = 2 * n + 2;
      const molar = 12 * n + h;
      specs.push({
        principle: "Organik kimyo · Alkanlar",
        stem: `Tarkibida ${n} ta uglerod atomi bo‘lgan to‘yingan uglevodorod (alkan) ning molyar massasi necha g/mol ga teng?`,
        correct: `${molar} g/mol`,
        distractors: pickNumericDistractors(molar, [-2, 2, 14], "g/mol"),
        explanation: `Alkan formulasi C${n}H${h}; M = 12·${n} + ${h} = ${molar} g/mol.`,
      });
      specs.push({
        principle: "Organik kimyo · Alkenlar",
        stem: `Tarkibida ${n + 1} ta uglerod atomi bo‘lgan bitta qo‘shbog‘li alken molekulasida nechta vodorod atomi mavjud?`,
        correct: `${2 * (n + 1)} ta`,
        distractors: [
          `${2 * (n + 1) + 2} ta`,
          `${2 * (n + 1) - 2} ta`,
          `${n + 3} ta`,
        ],
        explanation: `Alkenlarning umumiy formulasi CₙH₂ₙ bo‘lgani uchun H soni ${2 * (n + 1)} ta.`,
      });
    }
    // 2. Gas volume at STP: V = n * 22.4 L
    for (let tenths = 5; tenths <= 120; tenths += 1) {
      const mol = tenths / 10;
      const vol = Number((mol * 22.4).toFixed(2));
      const volStr = vol.toFixed(2);
      specs.push({
        principle: "Stexiometriya · Gaz hajmi",
        stem: `Normal sharoitda (n.sh.) ${mol} mol istalgan ideal gaz qancha hajmni egallaydi?`,
        correct: `${volStr} litr`,
        distractors: pickNumericDistractors(vol, [-11.2, 11.2, 22.4], "litr", 2),
        explanation: `V = n · Vₘ = ${mol} · 22,4 = ${volStr} litr.`,
      });
    }
    // 3. Solution mass percentage w = m_solute / m_solution * 100
    for (let solute = 10; solute <= 90; solute += 5) {
      for (let water = 40; water <= 200; water += 20) {
        const total = solute + water;
        const pct = (solute / total) * 100;
        const pctStr = pct.toFixed(1);
        specs.push({
          principle: "Eritmalar konsentratsiyasi",
          stem: `${solute} g tuz ${water} g suvda eritildi. Hosil bo‘lgan eritmadagi tuzning massa ulushini (%) toping:`,
          correct: `${pctStr}%`,
          distractors: [
            `${((solute / water) * 100).toFixed(1)}%`,
            `${(pct + 8.5).toFixed(1)}%`,
            `${Math.max(1, pct - 5.2).toFixed(1)}%`,
          ],
          explanation: `m(eritma) = ${solute} + ${water} = ${total} g; ω = (${solute}/${total})·100% ≈ ${pctStr}%.`,
        });
      }
    }
    // 4. pH from 10^(-k)
    for (let k = 1; k <= 13; k++) {
      const muhit = k < 7 ? "kislotali" : k === 7 ? "neytral" : "ishqoriy";
      const oppMuhit = k < 7 ? "ishqoriy" : "kislotali";
      const distractors: [string, string, string] =
        k === 7
          ? ["pH = 1 (kislotali muhit)", "pH = 14 (ishqoriy muhit)", "pH = 7 (ishqoriy muhit)"]
          : [
              `pH = ${14 - k} (${oppMuhit} muhit)`,
              `pH = ${k} (${oppMuhit} muhit)`,
              `pH = ${14 - k} (${muhit} muhit)`,
            ];
      specs.push({
        principle: "Eritma muhiti · pH",
        stem: `Suvli eritmada vodorod ionlari konsentratsiyasi [H⁺] = 10⁻${k} mol/l ga teng bo‘lsa, eritmaning pH qiymati va muhitini aniqlang:`,
        correct: `pH = ${k} (${muhit} muhit)`,
        distractors,
        explanation: `pH = −lg[H⁺] = ${k}.`,
      });
    }
  } else if (moduleId === "cert-sub-informatika") {
    // 1. Decimal -> Binary (10..180)
    for (let dec = 11; dec <= 190; dec++) {
      const bin = dec.toString(2);
      const w1 = (dec + 2).toString(2);
      const w2 = (dec - 1).toString(2);
      const w3 = (dec ^ 4).toString(2);
      specs.push({
        principle: "Sanoq tizimlari",
        stem: `O‘nlik sanoq tizimidagi ${dec} sonining ikkilik (binary) sanoq tizimidagi yozuvini toping:`,
        correct: bin,
        distractors: pickUniqueDistractors([w1, w2, w3, (dec + 5).toString(2)], bin, "10101", rng),
        explanation: `${dec}₁₀ = ${bin}₂ (2 ning darajalari yig‘indisi sifatida yoyiladi).`,
      });
    }
    // 2. Binary -> Decimal (20..160)
    for (let dec = 191; dec <= 340; dec++) {
      const bin = dec.toString(2);
      specs.push({
        principle: "Sanoq tizimlari",
        stem: `Ikkilik sanoq tizimidagi ${bin}₂ sonining o‘nlik sanoq tizimidagi qiymati nechaga teng?`,
        correct: String(dec),
        distractors: pickNumericDistractors(dec, [-4, 2, 8]),
        explanation: `${bin}₂ = ${dec}₁₀.`,
      });
    }
    // 3. Memory size conversions
    for (let kb = 2; kb <= 64; kb++) {
      const bits = kb * 1024 * 8;
      specs.push({
        principle: "Axborot o‘lchov birliklari",
        stem: `${kb} Kilobayt (KB) hajmdagi matn fayli necha bit axborotni tashkil etadi (1 KB = 1024 bayt)?`,
        correct: `${bits} bit`,
        distractors: pickNumericDistractors(bits, [-1024, 1024, 4096], "bit"),
        explanation: `${kb} × 1024 × 8 = ${bits} bit.`,
      });
    }
    // 4. Binary search complexity steps
    for (let p = 4; p <= 22; p++) {
      const count = 2 ** p;
      specs.push({
        principle: "Algoritmlar · Ikkilik qidiruv",
        stem: `Saralangan ${count} ta elementdan iborat massivda ikkilik qidiruv (Binary Search) eng ko‘pi bilan necha taqqoslashda elementni tekshiradi?`,
        correct: `${p} ta qadam`,
        distractors: [`${p + 2} ta qadam`, `${Math.max(1, p - 2)} ta qadam`, `${count / 2} ta qadam`],
        explanation: `log₂(${count}) = ${p} qadam.`,
      });
    }
  } else if (moduleId === "cert-sub-biologiya") {
    // 1. Chargaff's rule: A = T, G = C, A + G = 50%
    for (let a = 6; a <= 44; a++) {
      const g = 50 - a;
      specs.push({
        principle: "Molekulyar biologiya · Chargaff qoidasi",
        stem: `Ikki zanjirli DNK molekulasida adenin (A) nukleotidlari barcha nukleotidlarning ${a}% ini tashkil etadi. Guanin (G) nukleotidlari necha foiz bo‘ladi?`,
        correct: `${g}%`,
        distractors: [`${a}%`, `${100 - a}%`, `${Math.max(1, g + 5)}%`],
        explanation: `A = T = ${a}%, demak G + C = 100% − ${2 * a}% = ${2 * g}%, G = ${g}%.`,
      });
    }
    // 2. Chromosome count 2n -> gamete n
    for (let n = 4; n <= 42; n++) {
      const diploid = n * 2;
      specs.push({
        principle: "Genetika · Xromosomalar to‘plami",
        stem: `Organizm somatik hujayrasida diploid xromosomalar to‘plami 2n = ${diploid} ga teng bo‘lsa, uning jinsiy hujayrasida (gametasida) nechta xromosoma bo‘ladi?`,
        correct: `${n} ta`,
        distractors: [`${diploid} ta`, `${diploid * 2} ta`, `${n + 2} ta`],
        explanation: `Meyoz natijasida gametalarda gaploid (n = ${diploid}/2 = ${n}) to‘plam hosil bo‘ladi.`,
      });
    }
    // 3. ATP yield in cellular respiration (1 glucose -> 38 ATP total, 2 anaerobic, 36 aerobic)
    for (let mol = 2; mol <= 60; mol++) {
      const totalAtp = mol * 38;
      specs.push({
        principle: "Hujayra energetikasi",
        stem: `${mol} molekula glyukoza kislorodli sharoitda to‘liq oksidlanganda jami necha molekula ATF sintezlanadi?`,
        correct: `${totalAtp} ta ATF`,
        distractors: [
          `${mol * 2} ta ATF`,
          `${mol * 36} ta ATF`,
          `${totalAtp + 38} ta ATF`,
        ],
        explanation: `1 molekula glyukozaning to‘liq oksidlanishida 2 + 36 = 38 ta ATF hosil bo‘ladi (${mol}·38 = ${totalAtp}).`,
      });
      const anaerobicAtp = mol * 2;
      specs.push({
        principle: "Anaerob glikoliz",
        stem: `${mol} molekula glyukoza kislorodsiz bosqich (glikoliz) da sut kislotagacha parchalanganda sof necha molekula ATF hosil bo‘ladi?`,
        correct: `${anaerobicAtp} ta ATF`,
        distractors: [
          `${mol * 36} ta ATF`,
          `${mol * 38} ta ATF`,
          `${anaerobicAtp + 4} ta ATF`,
        ],
        explanation: `Har bir glyukoza glikolizda sof 2 ta ATF beradi (${mol}·2 = ${anaerobicAtp}).`,
      });
    }
    // 4. Codons for amino acids (3 nucleotides = 1 amino acid)
    for (let aa = 15; aa <= 120; aa += 3) {
      const nuc = aa * 3;
      specs.push({
        principle: "Oqsil biosintezi",
        stem: `Polipeptid zanjiri ${aa} ta aminokislotadan tashkil topgan. Uni kodlovchi iRNK qismida kamida nechta nukleotid mavjud?`,
        correct: `${nuc} ta`,
        distractors: [`${aa} ta`, `${aa * 6} ta`, `${nuc + 6} ta`],
        explanation: `Har bir aminokislota bitta triplet (3 ta nukleotid) bilan kodlanadi: ${aa}·3 = ${nuc}.`,
      });
    }
  } else if (moduleId === "cert-sub-geografiya") {
    // 1. Altitude temperature lapse rate (-6°C per 1000 m)
    for (let baseT = 16; baseT <= 34; baseT += 2) {
      for (let km = 1; km <= 6; km++) {
        const topT = baseT - km * 6;
        specs.push({
          principle: "Atmosfera · Balandlik harorati",
          stem: `Tog‘ etagida havo harorati +${baseT} °C ni tashkil etmoqda. ${km * 1000} metr balandlikda harorat taxminan necha daraja bo‘ladi (1000 m da −6 °C)?`,
          correct: `${topT >= 0 ? "+" : ""}${topT} °C`,
          distractors: [
            `${topT + 6 >= 0 ? "+" : ""}${topT + 6} °C`,
            `${topT - 6} °C`,
            `${baseT - km * 3} °C`,
          ],
          explanation: `${km} km balandlikda harorat ${km * 6} °C pasayadi: ${baseT} − ${km * 6} = ${topT} °C.`,
        });
      }
    }
    // 2. Map scale calculations (1 : K*100_000 -> 1 cm = K km)
    for (let kmPerCm = 1; kmPerCm <= 12; kmPerCm++) {
      for (let cm = 2; cm <= 15; cm++) {
        const dist = kmPerCm * cm;
        const scaleDenom = (kmPerCm * 100000).toLocaleString("en-US").replace(/,/g, " ");
        specs.push({
          principle: "Kartografiya · Masshtab",
          stem: `1:${scaleDenom} masshtabli xaritada ikki shahar orasidagi kesma ${cm} sm ga teng. Joydagi haqiqiy masofani toping:`,
          correct: `${dist} km`,
          distractors: pickNumericDistractors(dist, [-kmPerCm, kmPerCm, cm * 2], "km"),
          explanation: `1 sm = ${kmPerCm} km bo‘lgani uchun ${cm} sm = ${dist} km.`,
        });
      }
    }
    // 3. Time zones (15° = 1 hour)
    for (let deg = 15; deg <= 165; deg += 15) {
      for (let hour = 6; hour <= 14; hour += 2) {
        const localHour = (hour + deg / 15) % 24;
        specs.push({
          principle: "Soat mintaqalari",
          stem: `Grinvich meridianida (0°) soat ${String(hour).padStart(2, "0")}:00 bo‘lganda, ${deg}° sharqiy uzunlikdagi shaharda mahalliy vaqt nechchi bo‘ladi?`,
          correct: `${String(localHour).padStart(2, "0")}:00`,
          distractors: [
            `${String((localHour + 2) % 24).padStart(2, "0")}:00`,
            `${String((localHour + 23) % 24).padStart(2, "0")}:00`,
            `${String((hour - deg / 15 + 24) % 24).padStart(2, "0")}:00`,
          ],
          explanation: `${deg}° / 15° = ${deg / 15} soat oldinda: ${hour} + ${deg / 15} = ${localHour}:00.`,
        });
      }
    }
    // 4. Ocean salinity (g salt per L)
    for (let sal = 12; sal <= 42; sal++) {
      for (let liters = 2; liters <= 5; liters++) {
        const grams = sal * liters;
        specs.push({
          principle: "Okeanologiya · Sho‘rlik",
          stem: `Suvining o‘rtacha sho‘rligi ${sal}‰ (promille) bo‘lgan dengizning ${liters} litr suvidan necha gramm tuz olish mumkin?`,
          correct: `${grams} g`,
          distractors: pickNumericDistractors(grams, [-sal, sal, 15], "g"),
          explanation: `1 litr suvda ${sal} g tuz bor; ${liters} litrda ${sal}·${liters} = ${grams} g.`,
        });
      }
    }
  } else if (moduleId === "cert-sub-astronomiya") {
    // 1. Parsec <-> Light years (1 pc ≈ 3.26 ly)
    for (let pc = 2; pc <= 120; pc++) {
      const ly = Number((pc * 3.26).toFixed(2));
      const lyStr = ly.toFixed(2);
      specs.push({
        principle: "Astrometriya · Masofa",
        stem: `Yulduzgacha bo‘lgan masofa ${pc} parsekka teng. Bu masofa taxminan necha yorug‘lik yilini tashkil etadi (1 parsek ≈ 3,26 y.y.)?`,
        correct: `${lyStr} yorug‘lik yili`,
        distractors: pickNumericDistractors(ly, [-3.26, 3.26, 6.52], "yorug‘lik yili", 2),
        explanation: `${pc} × 3,26 = ${lyStr} yorug‘lik yili.`,
      });
    }
    // 2. Astronomical units light travel time (1 a.u. ≈ 500 seconds = 8.33 min)
    for (let au = 2; au <= 80; au++) {
      const secs = au * 500;
      specs.push({
        principle: "Kosmik optika",
        stem: `Quyoshdan ${au} astronomik birlik (a.b.) uzoqlikdagi osmon jismiga Quyosh nuri necha sekundda yetib boradi (1 a.b. ≈ 500 s)?`,
        correct: `${secs} s`,
        distractors: pickNumericDistractors(secs, [-500, 500, 1000], "s"),
        explanation: `1 a.b. masofani yorug‘lik ~500 s da o‘tadi: ${au} × 500 = ${secs} s.`,
      });
    }
    // 3. Telescope magnification Gamma = F_obj / f_oc
    for (let fob = 600; fob <= 2400; fob += 200) {
      for (let foc = 5; foc <= 30; foc += 5) {
        const mag = Math.round(fob / foc);
        specs.push({
          principle: "Teleskop optikasi",
          stem: `Obyektivining fokus masofasi F = ${fob} mm va okulyari f = ${foc} mm bo‘lgan teleskopning kattalashtirishi nechaga teng?`,
          correct: `${mag} marta`,
          distractors: pickNumericDistractors(mag, [-10, 15, 25], "marta"),
          explanation: `Γ = F_ob / f_ok = ${fob} / ${foc} = ${mag} marta.`,
        });
      }
    }
  } else if (moduleId === "cert-sub-iqtisodiyot") {
    // 1. Supply & Demand Equilibrium Qd = A - bP, Qs = C + dP
    for (let pStar = 4; pStar <= 24; pStar += 2) {
      for (let b = 2; b <= 6; b++) {
        for (let d = 1; d <= 5; d++) {
          const qStar = 20 + b * 4;
          const A = qStar + b * pStar;
          const C = qStar - d * pStar;
          if (C < 0) continue;
          specs.push({
            principle: "Bozor muvozanati",
            stem: `Talab funksiyasi Qd = ${A} − ${b}P va taklif funksiyasi Qs = ${C} + ${d}P ko‘rinishida berilgan. Muvozanat narxi (P*) va hajmi (Q*) ni toping:`,
            correct: `P* = ${pStar}, Q* = ${qStar}`,
            distractors: [
              `P* = ${pStar + 2}, Q* = ${qStar - 4}`,
              `P* = ${Math.max(1, pStar - 2)}, Q* = ${qStar + 4}`,
              `P* = ${pStar + 4}, Q* = ${qStar}`,
            ],
            explanation: `${A} − ${b}P = ${C} + ${d}P => ${b + d}P = ${A - C} => P* = ${pStar}; Q* = ${qStar}.`,
          });
        }
      }
    }
    // 2. Profit margin & revenue calculations
    for (let cost = 100; cost <= 500; cost += 50) {
      for (let markup = 15; markup <= 65; markup += 10) {
        const revenue = Math.round(cost * (1 + markup / 100));
        const profit = revenue - cost;
        specs.push({
          principle: "Korxona foydasi",
          stem: `Korxonaning umumiy xarajatlari ${cost} mln so‘m, mahsulot sotishdan tushgan yalpi tushumi esa ${revenue} mln so‘m bo‘lsa, sof foyda va xarajatga nisbatan rentabellik (%) qancha?`,
          correct: `${profit} mln so‘m (${markup}%)`,
          distractors: [
            `${profit + 15} mln so‘m (${markup + 5}%)`,
            `${Math.max(5, profit - 10)} mln so‘m (${markup - 5}%)`,
            `${revenue} mln so‘m (${100 + markup}%)`,
          ],
          explanation: `Foyda = ${revenue} − ${cost} = ${profit} mln so‘m; rentabellik = (${profit}/${cost})·100% = ${markup}%.`,
        });
      }
    }
    // 3. GDP Expenditure method Y = C + I + G + NX
    for (let c = 120; c <= 220; c += 20) {
      for (let inv = 30; inv <= 70; inv += 10) {
        for (let g = 40; g <= 80; g += 20) {
          const nx = 15;
          const gdp = c + inv + g + nx;
          specs.push({
            principle: "Makroiqtisodiyot · YaIM",
            stem: `Iste’mol xarajatlari C = ${c}, investitsiyalar I = ${inv}, davlat xarajatlari G = ${g} va sof eksport NX = ${nx} mlrd sh.b. bo‘lsa, YaIM hajmi qancha?`,
            correct: `${gdp} mlrd`,
            distractors: pickNumericDistractors(gdp, [-nx * 2, 20, -15], "mlrd"),
            explanation: `YaIM = C + I + G + NX = ${c} + ${inv} + ${g} + ${nx} = ${gdp} mlrd.`,
          });
        }
      }
    }
  } else if (moduleId === "cert-sub-mantiq") {
    // 1. Arithmetic & Alternating sequences
    for (let start = 3; start <= 45; start++) {
      for (let step = 3; step <= 11; step++) {
        const s1 = start;
        const s2 = s1 + step;
        const s3 = s2 + step * 2;
        const s4 = s3 + step * 3;
        const s5 = s4 + step * 4;
        specs.push({
          principle: "Sonlar qatori mantiqi",
          stem: `Ketma-ketlik qonuniyatini aniqlang: ${s1}, ${s2}, ${s3}, ${s4}, ?`,
          correct: String(s5),
          distractors: pickNumericDistractors(s5, [-step, step, -2 * step]),
          explanation: `Farqlar +${step}, +${step * 2}, +${step * 3}, +${step * 4} tartibida ortib bormoqda: ${s4} + ${step * 4} = ${s5}.`,
        });
      }
    }
    // 2. Set inclusion-exclusion |A u B|
    for (let total = 30; total <= 60; total += 5) {
      for (let a = 15; a <= total - 5; a += 5) {
        for (let b = 14; b <= total - 4; b += 6) {
          const both = a + b - total;
          if (both <= 1 || both >= Math.min(a, b)) continue;
          specs.push({
            principle: "To‘plamlar mantiqi · Eyler doiralari",
            stem: `Guruhdagi ${total} nafar tinglovchidan ${a} nafari matematika, ${b} nafari esa informatika kursiga qatnaydi (hamma kamida bitta kursda). Necha nafar tinglovchi ikkala kursda ham o‘qiydi?`,
            correct: `${both} nafar`,
            distractors: pickNumericDistractors(both, [-2, 3, 5], "nafar"),
            explanation: `|A ∩ B| = ${a} + ${b} − ${total} = ${both} nafar.`,
          });
        }
      }
    }
  } else if (moduleId === "cert-sub-ekologiya") {
    // 10% Lindeman rule across trophic levels
    for (let baseK = 10; baseK <= 150; baseK += 2) {
      const p1 = baseK * 1000;
      const lvl2 = p1 / 10;
      const lvl3 = lvl2 / 10;
      const lvl4 = lvl3 / 10;
      specs.push({
        principle: "Ekologik piramida · 10% qoidasi",
        stem: `Produtsentlar (yashil o‘simliklar) darajasida ${p1} kJ energiya to‘plangan. Ikkinchi tartibli konsumentlarga (o‘txo‘rni yeyuvchi yirtqichlarga) qancha energiya yetib boradi?`,
        correct: `${lvl3} kJ`,
        distractors: [`${lvl2} kJ`, `${lvl4} kJ`, `${p1} kJ`],
        explanation: `Produtsent (${p1}) → 1-konsument (${lvl2}) → 2-konsument (${lvl3} kJ).`,
      });
      specs.push({
        principle: "Ekologik piramida · Biomassa",
        stem: `Uchinchi tartibli yirtqich massasi ${baseK} kg ortishi uchun 10% qoidasiga ko‘ra birinchi bosqichda kamida necha kg o‘simlik biomassasi zarur?`,
        correct: `${p1} kg`,
        distractors: [`${lvl2} kg`, `${lvl3} kg`, `${p1 * 10} kg`],
        explanation: `3 bosqich pastga tushganda har bosqichda 10 marta ko‘payadi: ${baseK} × 10³ = ${p1} kg.`,
      });
    }
  } else if (moduleId === "cert-sub-chizmachilik") {
    // Drawing scale & dimensions
    for (let realMm = 20; realMm <= 240; realMm += 5) {
      for (const ratio of [2, 4, 5]) {
        const drawn = realMm / ratio;
        if (!Number.isInteger(drawn)) continue;
        specs.push({
          principle: "Kichraytirish masshtabi",
          stem: `Haqiqiy uzunligi ${realMm} mm bo‘lgan detal chizmada 1:${ratio} masshtab bilan chizildi. Chizmadagi kesma uzunligi va qo‘yiladigan o‘lcham soni qanday bo‘ladi?`,
          correct: `Kesma ${drawn} mm, o‘lcham soni ${realMm}`,
          distractors: [
            `Kesma ${drawn} mm, o‘lcham soni ${drawn}`,
            `Kesma ${realMm} mm, o‘lcham soni ${drawn}`,
            `Kesma ${realMm * ratio} mm, o‘lcham soni ${realMm}`,
          ],
          explanation: `1:${ratio} da chizma chizig‘i ${realMm}/${ratio} = ${drawn} mm chiziladi, lekin o‘lcham soni doimo haqiqiy o‘lcham (${realMm}) da yoziladi.`,
        });
      }
    }
    for (let d = 20; d <= 120; d += 2) {
      const axisStr = (d * 1.22).toFixed(1);
      specs.push({
        principle: "Izometriya · Ellips",
        stem: `Diametri d = ${d} mm bo‘lgan aylana izometrik proyeksiyada tasvirlanganda, ellipsning katta o‘qi taxminan necha millimetrga teng bo‘ladi (1,22·d)?`,
        correct: `${axisStr} mm`,
        distractors: [`${d.toFixed(1)} mm`, `${(d * 0.71).toFixed(1)} mm`, `${(d * 1.5).toFixed(1)} mm`],
        explanation: `Izometriyada ellips katta o‘qi 1,22·d = 1,22·${d} ≈ ${axisStr} mm.`,
      });
    }
  } else if (moduleId === "cert-sub-texnologiya") {
    // Gear ratio & Lever
    for (let z1 = 12; z1 <= 36; z1 += 4) {
      for (let k = 2; k <= 5; k++) {
        const z2 = z1 * k;
        const n1 = k * 120;
        const n2 = n1 / k;
        specs.push({
          principle: "Tishli uzatma kinematikasi",
          stem: `Yetakchi g‘ildirak tishlari z₁ = ${z1} ta bo‘lib minutiga ${n1} marta aylanadi. Unga ilashgan yetaklanuvchi g‘ildirak tishlari z₂ = ${z2} ta bo‘lsa, uning aylanish chastotasi nechaga teng?`,
          correct: `${n2} ayl/min`,
          distractors: [`${n1 * k} ayl/min`, `${n2 + 60} ayl/min`, `${Math.max(10, n2 - 30)} ayl/min`],
          explanation: `Uzatish nisbati i = z₂/z₁ = ${k}, shuning uchun n₂ = ${n1}/${k} = ${n2} ayl/min.`,
        });
      }
    }
    for (let f1 = 20; f1 <= 100; f1 += 10) {
      for (let l1 = 2; l1 <= 8; l1++) {
        for (let l2 = 1; l2 <= 4; l2++) {
          if (l1 === l2) continue;
          const f2 = (f1 * l1) / l2;
          if (!Number.isInteger(f2)) continue;
          specs.push({
            principle: "Richag muvozanati",
            stem: `Richagning l₁ = ${l1} m yelkasiga F₁ = ${f1} N kuch qo‘yilgan. Uni muvozanatlash uchun l₂ = ${l2} m yelkaga qancha kuch qo‘yish kerak?`,
            correct: `${f2} N`,
            distractors: pickNumericDistractors(f2, [-10, 15, 30], "N"),
            explanation: `F₁·l₁ = F₂·l₂ => F₂ = (${f1}·${l1})/${l2} = ${f2} N.`,
          });
        }
      }
    }
  } else if (moduleId === "cert-sub-jismoniy") {
    // Heart rate zones & 400m track speed
    for (let age = 15; age <= 45; age++) {
      const maxHr = 220 - age;
      const aeroLow = Math.round(maxHr * 0.65);
      const aeroHigh = Math.round(maxHr * 0.8);
      specs.push({
        principle: "Sport fiziologiyasi · Puls zonasi",
        stem: `${age} yoshli sportchi uchun taxminiy maksimal yurak urish chastotasi (220 − yosh) va sog‘lomlashtiruvchi aerob zona (~65–80%) qiymatini aniqlang:`,
        correct: `Maksimal ${maxHr} zarb/min (aerob: ${aeroLow}–${aeroHigh})`,
        distractors: [
          `Maksimal ${maxHr + 15} zarb/min (aerob: ${aeroLow + 15}–${aeroHigh + 15})`,
          `Maksimal ${maxHr - 20} zarb/min (aerob: ${aeroLow - 20}–${aeroHigh - 20})`,
          `Maksimal 200 zarb/min (aerob: 90–110)`,
        ],
        explanation: `220 − ${age} = ${maxHr} zarb/min; uning 65%–80% oralig‘i ${aeroLow}–${aeroHigh}.`,
      });
    }
    for (let laps = 1; laps <= 10; laps++) {
      for (let speed = 2; speed <= 8; speed++) {
        const dist = laps * 400;
        if (dist % speed !== 0) continue;
        const sec = dist / speed;
        specs.push({
          principle: "Yengil atletika · Tezlik",
          stem: `Yuguruvchi 400 metrli stadion yo‘lakchasida ${laps} marta to‘liq aylandi (jami ${dist} m) va masofani ${sec} sekundda bosib o‘tdi. Uning o‘rtacha tezligi qancha?`,
          correct: `${speed} m/s`,
          distractors: [`${speed + 2} m/s`, `${Math.max(1, speed - 1)} m/s`, `${speed + 4} m/s`],
          explanation: `v = S / t = ${dist} / ${sec} = ${speed} m/s.`,
        });
      }
    }
  }

  return specs;
}

function generateHistoryOrHumanitiesExtractions(
  bank: SubjectConceptBank,
  rng: () => number
): RawStemSpec[] {
  const specs: RawStemSpec[] = [];
  const concepts: readonly ConceptTuple[] = bank.concepts;

  // Century / Year arithmetic for history modules
  const datedEvents: Array<{ label: string; year: number; detail: string }> =
    bank.moduleId === "cert-sub-ozb-tarix"
      ? [
          { label: "Amir Temur markazlashgan davlat tuzishi", year: 1370, detail: "XIV asr, Movarounnahr" },
          { label: "Mirzo Ulug‘bekning Samarqandda hukmronligi boshlanishi", year: 1409, detail: "XV asr" },
          { label: "Alisher Navoiyning «Xamsa»ni tugallashi", year: 1485, detail: "XV asr" },
          { label: "Qo‘qon xonligining tashkil topishi", year: 1709, detail: "XVIII asr" },
          { label: "Samarqandda «Oyina» jurnali nashr etilishi", year: 1913, detail: "XX asr boshlari" },
          { label: "O‘zbekiston Respublikasi mustaqilligi e’lon qilinishi", year: 1991, detail: "XX asr oxiri" },
          { label: "BMTga O‘zbekistonning a’zo bo‘lishi", year: 1992, detail: "XX asr oxiri" },
          { label: "Ichan Qal’aning YUNESKO merosiga kiritilishi", year: 1990, detail: "XX asr oxiri" },
          { label: "Muhammad al-Xorazmiy hayoti va «Bayt ul-hikma» davri", year: 830, detail: "IX asr" },
          { label: "Xorazm Ma’mun akademiyasi faoliyati", year: 1004, detail: "XI asr" },
          { label: "Ibn Sino «Tib qonunlari» yaratilgan davr", year: 1025, detail: "XI asr" },
          { label: "Zahiriddin Muhammad Bobur tavallud yili", year: 1483, detail: "XV asr" },
        ]
      : bank.moduleId === "cert-sub-jahon-tarix"
        ? [
            { label: "Gutenberg bosma dastgohi ixtirosi", year: 1445, detail: "XV asr" },
            { label: "Kolumbning Amerikaga yetib borishi", year: 1492, detail: "XV asr oxiri" },
            { label: "Magellan dunyo aylanma safarining boshlanishi", year: 1519, detail: "XVI asr" },
            { label: "Magna Carta hujjati imzolanishi", year: 1215, detail: "XIII asr" },
            { label: "Liverpul–Manchester temir yo‘li ochilishi", year: 1830, detail: "XIX asr" },
            { label: "Yaponiyada Meydzi islohotlari boshlanishi", year: 1868, detail: "XIX asr" },
            { label: "Bretton-Vuds moliyaviy konferensiyasi", year: 1944, detail: "XX asr" },
            { label: "Birlashgan Millatlar Tashkiloti tuzilishi", year: 1945, detail: "XX asr" },
            { label: "Zamonaviy Olimpiya o‘yinlari tiklanishi (Afina)", year: 1896, detail: "XIX asr oxiri" },
            { label: "Vasko da Gamaning Hindistonga dengiz yo‘lini ochishi", year: 1498, detail: "XV asr" },
          ]
        : [];

  if (datedEvents.length >= 4) {
    for (const ev of datedEvents) {
      const century = Math.ceil(ev.year / 100);
      specs.push({
        principle: `${bank.subjectName} · Xronologiya`,
        stem: `«${ev.label}» tarixiy voqeasi qaysi yil va asrga to‘g‘ri keladi?`,
        correct: `${ev.year}-yil (${century}-asr)`,
        distractors: pickUniqueDistractors(
          datedEvents
            .filter((x) => x.label !== ev.label)
            .map((x) => `${x.year}-yil (${Math.ceil(x.year / 100)}-asr)`),
          `${ev.year}-yil (${century}-asr)`,
          "Boshqa sana",
          rng
        ),
        explanation: `${ev.label} — ${ev.year}-yil (${century}-asr).`,
      });
    }

    // Chronological comparisons & year differences
    for (let i = 0; i < datedEvents.length; i++) {
      for (let j = i + 1; j < datedEvents.length; j++) {
        const earlier =
          datedEvents[i].year < datedEvents[j].year ? datedEvents[i] : datedEvents[j];
        const later =
          datedEvents[i].year < datedEvents[j].year ? datedEvents[j] : datedEvents[i];
        const others = datedEvents
          .filter((e) => e.year > earlier.year && e.label !== later.label)
          .map((e) => e.label);
        if (others.length >= 2) {
          specs.push({
            principle: `${bank.subjectName} · Davrlar ketma-ketligi`,
            stem: `Quyidagi tarixiy voqealardan qaysi biri eng avval sodir bo‘lgan?`,
            correct: earlier.label,
            distractors: [later.label, others[0], others[1]],
            explanation: `${earlier.label} (${earlier.year}-yil) ko‘rsatilgan boshqa voqealardan oldin yuz bergan.`,
          });
        }
      }
    }
  }

  // Word analysis for Uzbek & Karakalpak linguistics
  if (bank.moduleId === "cert-sub-onatili" || bank.moduleId === "cert-sub-qoraqalpoq") {
    const sampleWords =
      bank.moduleId === "cert-sub-onatili"
        ? [
            "madaniyat", "ta’limot", "maktablar", "bilimdon", "respublika", "kutubxona",
            "o‘qituvchi", "adabiyot", "she’riyat", "tushuncha", "muvaffaqiyat", "taraqqiyot",
            "tafakkur", "qadriyat", "hamkorlik", "imtihonlar", "darsliklar", "mas’uliyat",
            "mustaqillik", "ijodkorlik", "tilshunoslik", "grammatika", "sintaksis", "leksika",
            "fonetika", "morfoloik", "tahlilchi", "ma’rifatli", "milliy", "zamonaviy",
          ]
        : [
            "Qaraqalpaqstan", "ádebiyat", "bilimlendiriw", "oqıwshılar", "tilshınıs",
            "mádeniyat", "shıǵarma", "dástanlar", "baxshılar", "jırawlar", "kitapxana",
            "mektepler", "ustazlar", "tálim-tárbiya", "sózlikler", "sesler", "buwınlar",
            "grammatika", "sintaksis", "fonetika", "morfologiya", "orfoepiya", "shejire",
            "bozatau", "ámudárya", "nókis", "qobız", "duwtar", "terme", "tolǵaw",
          ];
    const vowels = new Set(["a", "e", "i", "o", "u", "á", "ó", "ú", "ı", "í"]);
    for (const w of sampleWords) {
      const clean = w.toLowerCase().replace(/o‘|g‘/g, "o").replace(/[^a-záóúıí]/g, "");
      let vCount = 0;
      for (const ch of clean) {
        if (vowels.has(ch)) vCount++;
      }
      if (vCount < 1) continue;
      specs.push({
        principle: `${bank.subjectName} · Bo‘g‘in tuzilishi`,
        stem: `«${w}» so‘zida nechta bo‘g‘in (unli tovush) mavjud?`,
        correct: `${vCount} ta bo‘g‘in`,
        distractors: pickNumericDistractors(vCount, [-1, 1, 2], "ta bo‘g‘in"),
        explanation: `So‘zdagi bo‘g‘inlar soni undagi unlilar soniga teng (${vCount} ta).`,
      });
    }
  }

  // Triple concept contrast & scenario matching (guarantees rich coverage up to 500+)
  for (let i = 0; i < concepts.length; i++) {
    for (let j = i + 1; j < concepts.length; j++) {
      const a = concepts[i];
      const b = concepts[j];
      const defPool = concepts
        .filter((c) => c[0] !== a[0] && c[0] !== b[0])
        .map((c) => c[1]);
      const thirdDef = pickContextLinkedDistractors(
        concepts.filter((c) => c[0] !== a[0] && c[0] !== b[0]),
        (c) => c[1],
        (c) => c[3] === a[3],
        a[1],
        "Muqobil ta’rif",
        rng
      );
      if (thirdDef.length >= 2) {
        specs.push({
          principle: `${bank.subjectName} · Mazmun farqlash`,
          stem: `Quyidagi juftlikda «${b[0]}»ga emas, aynan «${a[0]}»ga tegishli ilmiy tavsifni belgilang:`,
          correct: a[1],
          distractors: [b[1], thirdDef[0] === b[1] ? thirdDef[1] : thirdDef[0], thirdDef[2] === b[1] ? (defPool[0] ?? thirdDef[1]) : thirdDef[2]],
          explanation: `«${a[0]}» — ${a[1]}; «${b[0]}» esa ${b[1]}.`,
        });
      }
      const factPool = pickContextLinkedDistractors(
        concepts.filter((c) => c[0] !== a[0] && c[0] !== b[0]),
        (c) => c[2],
        (c) => c[3] === a[3],
        a[2],
        "Boshqa xulosa",
        rng
      );
      specs.push({
        principle: `${bank.subjectName} · Amaliy qo‘llash tahlili`,
        stem: `${bank.subjectName} fanida «${a[4]}» holatini «${b[4]}» bilan solishtirganda, «${a[0]}»ning asosiy xulosasi qaysi?`,
        correct: a[2],
        distractors: [
          b[2],
          factPool[0] === b[2] ? factPool[1] : factPool[0],
          factPool[2] === b[2] ? factPool[1] : factPool[2],
        ],
        explanation: `«${a[0]}» (${a[4]}): ${a[2]}.`,
      });
      if (specs.length >= 560) break;
    }
    if (specs.length >= 560) break;
  }

  return specs;
}

function generateLanguageQuestions(pack: LanguagePack, rng: () => number): RawStemSpec[] {
  const specs: RawStemSpec[] = [];

  // 1. Foreign -> Uzbek (POS-linked and semantically close distractors)
  for (const item of pack.vocab) {
    specs.push({
      principle: `${pack.languageName} · Leksika`,
      stem: `${pack.languageName}dagi «${item.word}» (${item.pos}) so‘zining to‘g‘ri o‘zbekcha ma’nosini toping:`,
      correct: item.uz,
      distractors: pickContextLinkedDistractors(
        pack.vocab,
        (v) => v.uz,
        (v) => v.pos === item.pos,
        item.uz,
        "Boshqa ma’no",
        rng
      ),
      explanation: `«${item.word}» (${item.pos}) o‘zbek tilida «${item.uz}» degan ma’noni anglatadi.`,
    });
  }

  // 2. Uzbek -> Foreign (POS-linked and morphologically close distractors)
  for (const item of pack.vocab) {
    specs.push({
      principle: `${pack.languageName} · Tarjima`,
      stem: `O‘zbek tilidagi «${item.uz}» so‘zining ${pack.languageName}dagi mos ekvivalentini tanlang:`,
      correct: item.word,
      distractors: pickContextLinkedDistractors(
        pack.vocab,
        (v) => v.word,
        (v) => v.pos === item.pos,
        item.word,
        "variant",
        rng
      ),
      explanation: `«${item.uz}» tushunchasi «${item.word}» (${item.pos}) bilan ifodalanadi.`,
    });
  }

  // 3. Context fill-in-the-blank (POS-linked so all 4 options grammatically fit the slot!)
  for (const item of pack.vocab) {
    specs.push({
      principle: `${pack.languageName} · Kontekstda qo‘llash`,
      stem: `Ma’nosiga ko‘ra bo‘sh o‘rinni to‘ldiring: "${item.example}"`,
      correct: item.word,
      distractors: pickContextLinkedDistractors(
        pack.vocab,
        (v) => v.word,
        (v) => v.pos === item.pos,
        item.word,
        "variant",
        rng
      ),
      explanation: `Gap mazmuniga «${item.word}» (${item.uz}) mos keladi.`,
    });
  }

  // 4. Grammar templates
  for (const g of pack.grammarTemplates) {
    specs.push({
      principle: `${pack.languageName} · ${g.topic}`,
      stem: `${g.topic}: ${g.prompt}`,
      correct: g.correct,
      distractors: g.distractors,
      explanation: g.note,
    });
  }

  // 5. Sentence slots
  for (const s of pack.sentenceSlots) {
    specs.push({
      principle: `${pack.languageName} · ${s.topic}`,
      stem: `${s.topic}: ${s.template}`,
      correct: s.correct,
      distractors: s.distractors,
      explanation: s.note,
    });
  }

  // 6. Language-specific systematic grammar drills (Guarantees 500+ authentic language questions)
  if (pack.moduleId === "cert-lang-english") {
    const irregularVerbs: Array<[string, string, string, string]> = [
      ["begin", "began", "begun", "boshlamoq"],
      ["break", "broke", "broken", "sindirmoq"],
      ["bring", "brought", "brought", "olib kelmoq"],
      ["build", "built", "built", "qurmoq"],
      ["choose", "chose", "chosen", "tanlamoq"],
      ["drive", "drove", "driven", "haydamoq"],
      ["fall", "fell", "fallen", "yiqilmoq"],
      ["fly", "flew", "flown", "uchmoq"],
      ["forget", "forgot", "forgotten", "unutmoq"],
      ["freeze", "froze", "frozen", "muzlamoq"],
      ["give", "gave", "given", "bermoq"],
      ["grow", "grew", "grown", "o‘smoq"],
      ["know", "knew", "known", "bilmoq"],
      ["ride", "rode", "ridden", "minmoq"],
      ["rise", "rose", "risen", "ko‘tarilmoq"],
      ["shake", "shook", "shaken", "silkitmoq"],
      ["speak", "spoke", "spoken", "gapirmoq"],
      ["steal", "stole", "stolen", "o‘g‘irlamoq"],
      ["swear", "swore", "sworn", "qasam ichmoq"],
      ["swim", "swam", "swum", "suzmoq"],
      ["take", "took", "taken", "olmoq"],
      ["teach", "taught", "taught", "o‘qitmoq"],
      ["throw", "threw", "thrown", "otmoq"],
      ["wake", "woke", "woken", "uyg‘onmoq"],
      ["wear", "wore", "worn", "kiymoq"],
      ["write", "wrote", "written", "yozmoq"],
      ["seek", "sought", "sought", "izlamoq"],
      ["catch", "caught", "caught", "ushlamoq"],
      ["hide", "hid", "hidden", "yashirmoq"],
      ["sink", "sank", "sunk", "cho‘kmoq"],
    ];
    for (const [v1, v2, v3, uz] of irregularVerbs) {
      specs.push({
        principle: "English · Irregular Verbs (V3)",
        stem: `Complete Present Perfect: "She has already ___ the ${uz} task (${v1})."`,
        correct: v3,
        distractors: pickUniqueDistractors([v1, v2, `${v1}ed`, `${v1}ing`], v3, "done", rng),
        explanation: `${v1} – ${v2} – ${v3} (${uz}); Present Perfect requires V3 (${v3}).`,
      });
      specs.push({
        principle: "English · Past Simple (V2)",
        stem: `Choose Past Simple form of «to ${v1}»: "Yesterday they ___ it quickly."`,
        correct: v2,
        distractors: pickUniqueDistractors([v1, `${v1}ed`, `${v1}s`, `${v1}ing`], v2, "did", rng),
        explanation: `Past Simple (V2) of "${v1}" is "${v2}".`,
      });
    }
    const subjects = ["I", "You", "We", "They", "He", "She", "The committee", "Every student", "My mentor", "Our group"];
    for (const subj of subjects) {
      const isThird = subj === "He" || subj === "She" || subj === "The committee" || subj === "Every student" || subj === "My mentor" || subj === "Our group";
      const aux = isThird ? "has" : "have";
      const wrongAux = isThird ? "have" : "has";
      for (const item of pack.vocab.slice(0, 30)) {
        if (specs.length >= 520) break;
        specs.push({
          principle: "English · Agreement & Part of Speech",
          stem: `Choose the grammatically correct word order & auxiliary for subject «${subj}» with «${item.word}»:`,
          correct: `${subj} ${aux} studied «${item.word}» (${item.pos})`,
          distractors: [
            `${subj} ${wrongAux} studied «${item.word}» (${item.pos})`,
            `${subj} ${isThird ? "are" : "is"} studied «${item.word}» (${item.pos})`,
            `${subj} ${aux} study «${item.word}» (${item.pos})`,
          ],
          explanation: `With "${subj}", Present Perfect uses "${aux} + V3".`,
        });
      }
    }
  } else if (pack.moduleId === "cert-lang-russian") {
    // [nom, gen, dat, acc, inst, prep, genPlural]
    const rusCases: Array<[string, string, string, string, string, string, string]> = [
      ["студент", "студента", "студенту", "студента", "студентом", "о студенте", "студентов"],
      ["книга", "книги", "книге", "книгу", "книгой", "о книге", "книг"],
      ["учитель", "учителя", "учителю", "учителя", "учителем", "об учителе", "учителей"],
      ["задача", "задачи", "задаче", "задачу", "задачей", "о задаче", "задач"],
      ["язык", "языка", "языку", "язык", "языком", "о языке", "языков"],
      ["страна", "страны", "стране", "страну", "страной", "о стране", "стран"],
      ["наука", "науки", "науке", "науку", "наукой", "о науке", "наук"],
      ["словарь", "словаря", "словарю", "словарь", "словарём", "о словаре", "словарей"],
      ["лекция", "лекции", "лекции", "лекцию", "лекцией", "о лекции", "лекций"],
      ["проект", "проекта", "проекту", "проект", "проектом", "о проекте", "проектов"],
      ["текст", "текста", "тексту", "текст", "текстом", "о тексте", "текстов"],
      ["правило", "правила", "правилу", "правило", "правилом", "о правиле", "правил"],
      ["письмо", "письма", "письму", "письмо", "письмом", "о письме", "писем"],
      ["школа", "школы", "школе", "школу", "школой", "о школе", "школ"],
      ["город", "города", "городу", "город", "городом", "о городе", "городов"],
      ["музей", "музея", "музею", "музей", "музеем", "о музее", "музеев"],
      ["журнал", "журнала", "журналу", "журнал", "журналом", "о журнале", "журналов"],
      ["институт", "института", "институту", "институт", "институтом", "об институте", "институтов"],
      ["пример", "примера", "примеру", "пример", "примером", "о примере", "примеров"],
      ["вопрос", "вопроса", "вопросу", "вопрос", "вопросом", "о вопросе", "вопросов"],
    ];
    for (const [nom, gen, dat, acc, inst, prep, genPl] of rusCases) {
      specs.push({
        principle: "Русский язык · Родительный падеж",
        stem: `Поставьте существительное «${nom}» в Родительный падеж единственного числа («без чего/кого?»):`,
        correct: gen,
        distractors: pickUniqueDistractors([nom, dat, acc, inst, genPl], gen, `${nom}а`, rng),
        explanation: `Родительный падеж (кого? чего?) слова «${nom}» — ${gen}.`,
      });
      specs.push({
        principle: "Русский язык · Предложный падеж",
        stem: `Выберите правильную форму Предложного падежа для слова «${nom}» («говорили о ...»):`,
        correct: prep,
        distractors: pickUniqueDistractors([`о ${nom}`, `о ${acc}`, `к ${dat}`, `с ${inst}`], prep, `об ${nom}`, rng),
        explanation: `Предложный падеж (о ком? о чём?): ${prep}.`,
      });
      specs.push({
        principle: "Русский язык · Дательный падеж",
        stem: `Укажите форму Дательного падежа единственного числа («к / благодаря ...») слова «${nom}»:`,
        correct: dat,
        distractors: pickUniqueDistractors([nom, gen, acc, inst, genPl], dat, `${nom}у`, rng),
        explanation: `Дательный падеж (кому? чему?): ${dat}.`,
      });
    }
    // Vocabulary synonym / part of speech / antonym pairings
    for (const v of pack.vocab) {
      specs.push({
        principle: "Русский язык · Части речи",
        stem: `К какой части речи относится русское слово «${v.word}» («${v.uz}»)?`,
        correct:
          v.pos === "сущ."
            ? "Имя существительное"
            : v.pos === "прил."
              ? "Имя прилагательное"
              : "Глагол",
        distractors: [
          v.pos === "сущ." ? "Глагол" : "Имя существительное",
          v.pos === "прил." ? "Наречие" : "Имя прилагательное",
          "Союз",
        ],
        explanation: `Слово «${v.word}» (${v.uz}) — ${v.pos}.`,
      });
    }
  } else {
    // German, French, Arabic structured morphology & POS exercises (scoped per language!)
    const posConfigByLang: Record<
      string,
      { map: Record<string, string>; pool: string[] }
    > = {
      "cert-lang-german": {
        map: {
          Nomen: "Ot — Substantiv",
          Adjektiv: "Sifat — Adjektiv",
          Verb: "Fe’l — Verb",
          Adverb: "Ravish — Adverb",
        },
        pool: ["Ot — Substantiv", "Sifat — Adjektiv", "Fe’l — Verb", "Ravish — Adverb"],
      },
      "cert-lang-french": {
        map: {
          "nom f.": "Ayol jinsidagi ot",
          "nom m.": "Erkak jinsidagi ot",
          "adj.": "Sifat",
          verbe: "Fe’l",
          "adv.": "Ravish",
        },
        pool: ["Ayol jinsidagi ot", "Erkak jinsidagi ot", "Sifat", "Fe’l", "Ravish"],
      },
      "cert-lang-arabic": {
        map: {
          "اسم": "Ism (ot)",
          "فعل": "Fe’l (harakat)",
          "مصدر": "Masdar (nom)",
          "صفة": "Sifat (belgi)",
        },
        pool: ["Ism (ot)", "Fe’l (harakat)", "Masdar (nom)", "Sifat (belgi)"],
      },
    };
    const cfg = posConfigByLang[pack.moduleId];
    const posMap = cfg?.map ?? {};
    const posPool = cfg?.pool ?? ["Ot", "Sifat", "Fe’l", "Ravish"];
    for (const v of pack.vocab) {
      const label = posMap[v.pos] ?? v.pos;
      specs.push({
        principle: `${pack.languageName} · So‘z turkumi`,
        stem: `«${v.word}» («${v.uz}») so‘zi ${pack.languageName} grammatikasida qaysi turkum yoki shaklga mansub?`,
        correct: label,
        distractors: pickUniqueDistractors(posPool, label, "Bog‘lovchi", rng),
        explanation: `«${v.word}» (${v.uz}) — ${label}.`,
      });
    }
  }

  // Universal pairwise semantic contrast across vocabulary to ensure clean 500+
  for (let i = 0; i < pack.vocab.length; i++) {
    for (let j = i + 1; j < pack.vocab.length; j++) {
      if (specs.length >= 540) break;
      const a = pack.vocab[i];
      const b = pack.vocab[j];
      specs.push({
        principle: `${pack.languageName} · Lug‘at juftligi`,
        stem: `«${a.word}» va «${b.word}» so‘zlarining o‘zbekcha tarjimalari qaysi qatorda mos tartibda to‘g‘ri berilgan?`,
        correct: `${a.uz} — ${b.uz}`,
        distractors: [
          `${b.uz} — ${a.uz}`,
          `${a.uz} — ${pack.vocab[(j + 1) % pack.vocab.length].uz}`,
          `${pack.vocab[(i + 2) % pack.vocab.length].uz} — ${b.uz}`,
        ],
        explanation: `«${a.word}» = ${a.uz}; «${b.word}» = ${b.uz}.`,
      });
    }
    if (specs.length >= 540) break;
  }

  return specs;
}

export function buildCertificateModuleBank(moduleId: string): Question[] {
  const cached = BANK_CACHE.get(moduleId);
  if (cached) return cached;

  const modMeta = MILLIY_SERTIFIKAT_MODULES.find((m) => m.id === moduleId);
  if (!modMeta) return [];

  const rng = mulberry32(hashModuleId(moduleId) ^ 0x9e3779b9);
  const specs: RawStemSpec[] = [];
  const seenStems = new Set<string>();

  const pushSpec = (spec: RawStemSpec) => {
    if (specs.length >= MILLIY_SERTIFIKAT_BANK_SIZE + 60) return;
    const key = spec.stem.trim().toLowerCase();
    if (seenStems.has(key)) return;
    const uniqueOpts = new Set([
      spec.correct.trim().toLowerCase(),
      ...spec.distractors.map((d) => d.trim().toLowerCase()),
    ]);
    if (uniqueOpts.size !== 4) return;
    seenStems.add(key);
    specs.push(spec);
  };

  let defaultCat: CategoryId = "logic";

  if (modMeta.kind === "language") {
    const pack = LANGUAGE_PACKS.find((p) => p.moduleId === moduleId);
    if (pack) {
      defaultCat = "moral";
      for (const s of generateLanguageQuestions(pack, rng)) {
        pushSpec(s);
      }
    }
  } else {
    const subjectBank = SUBJECT_CONCEPT_BANKS.find((b) => b.moduleId === moduleId);
    if (subjectBank) {
      defaultCat = subjectBank.cat;
      // Put applied parametric specs first so STEM/language banks have heavy practical computation
      for (const s of generateDomainAppliedSpecs(moduleId, rng)) {
        pushSpec(s);
      }
      pushConceptQuestions(subjectBank, rng, pushSpec);
      if (specs.length < MILLIY_SERTIFIKAT_BANK_SIZE) {
        for (const s of generateHistoryOrHumanitiesExtractions(subjectBank, rng)) {
          pushSpec(s);
          if (specs.length >= MILLIY_SERTIFIKAT_BANK_SIZE + 20) break;
        }
      }
    }
  }

  // Deterministic slice/shuffle to exact 500 questions
  const ordered = shuffleArray(specs, mulberry32(hashModuleId(moduleId) + 42)).slice(
    0,
    MILLIY_SERTIFIKAT_BANK_SIZE
  );

  const questions = ordered.map((spec, idx) =>
    buildQuestion({
      id: `ms-${moduleId}-q${idx + 1}`,
      moduleId,
      cat: defaultCat,
      principle: spec.principle,
      stem: spec.stem,
      correct: spec.correct,
      distractors: spec.distractors,
      explanation: spec.explanation,
      rng: mulberry32(hashModuleId(moduleId) + idx * 131 + 7),
    })
  );

  BANK_CACHE.set(moduleId, questions);
  return questions;
}

/**
 * Har kirganda 500 talik bankdan 100 ta savol ajratib beradi.
 * - `variantIndex` (1..5): 500 savolni 100 tadan 5 ta blok (1–100, 101–200, ..., 401–500) ko‘rinishida ochadi.
 * - `variantIndex` berilmasa: har kirishda yangi `seed` bilan tasodifiy 100 ta savol tanlab beradi.
 */
export function buildCertificate100Questions(
  moduleId: string,
  options?: { variantIndex?: 1 | 2 | 3 | 4 | 5; seed?: number }
): Question[] {
  const fullBank = buildCertificateModuleBank(moduleId);
  if (fullBank.length === 0) return [];

  if (options?.variantIndex) {
    const start = (options.variantIndex - 1) * MILLIY_SERTIFIKAT_SESSION_SIZE;
    return fullBank.slice(start, start + MILLIY_SERTIFIKAT_SESSION_SIZE);
  }

  const seed = options?.seed ?? Date.now();
  return shuffleArray(fullBank, mulberry32(seed)).slice(
    0,
    MILLIY_SERTIFIKAT_SESSION_SIZE
  );
}
