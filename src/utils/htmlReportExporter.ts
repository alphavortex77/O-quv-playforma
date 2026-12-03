import { DTM_SUBJECT_META } from "../data/dtmQuestions";
import { ALL_CATEGORIES, CATEGORY_META, LETTERS } from "../data/questions";
import type { AttemptRecord, QuizSession } from "../types/quiz";
import { computeCadetProfile } from "./gamificationEngine";
import {
  computeOverallAnalytics,
  formatDuration,
  scoreQuizSession,
} from "./quizEngine";

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const SHARED_HTML_STYLES = `
  :root {
    color-scheme: dark;
    --bg: #080c14;
    --surface: #111827;
    --surface-2: #0d1422;
    --ink: #f4f6fb;
    --muted: #94a3b8;
    --gold: #d4af37;
    --ok: #22c55e;
    --bad: #ef4444;
    --border: rgba(212, 175, 55, 0.25);
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 32px 20px;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    background: var(--bg);
    color: var(--ink);
    line-height: 1.55;
  }
  .container { max-width: 960px; margin: 0 auto; }
  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 24px;
    margin-bottom: 20px;
  }
  .eyebrow {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--gold);
    margin: 0 0 6px;
  }
  h1, h2, h3 { margin: 0 0 10px; line-height: 1.25; }
  h1 { font-size: 28px; }
  h2 { font-size: 20px; margin-bottom: 14px; }
  .muted { color: var(--muted); font-size: 14px; }
  .grid-4 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
    gap: 12px;
    margin-top: 16px;
  }
  .stat {
    background: var(--surface-2);
    border: 1px solid rgba(148, 163, 184, 0.18);
    border-radius: 12px;
    padding: 14px;
  }
  .stat-label { font-size: 12px; color: var(--muted); }
  .stat-val { font-size: 22px; font-weight: 700; margin-top: 4px; font-variant-numeric: tabular-nums; }
  .ok { color: var(--ok); }
  .bad { color: var(--bad); }
  .gold { color: var(--gold); }
  .bar-row { margin-bottom: 12px; }
  .bar-meta { display: flex; justify-content: space-between; font-size: 13px; margin-bottom: 5px; }
  .bar-track { height: 8px; border-radius: 999px; background: var(--surface-2); overflow: hidden; }
  .bar-fill { height: 100%; background: linear-gradient(90deg, #d4af37, #38bdf8); border-radius: 999px; }
  table { width: 100%; border-collapse: collapse; font-size: 13px; }
  th, td { padding: 10px 8px; text-align: left; border-bottom: 1px solid rgba(148, 163, 184, 0.16); }
  th { color: var(--gold); font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; }
  .q-item {
    background: var(--surface);
    border: 1px solid rgba(148, 163, 184, 0.2);
    border-radius: 14px;
    padding: 18px;
    margin-bottom: 14px;
  }
  .q-head { display: flex; justify-content: space-between; gap: 12px; font-size: 12px; color: var(--muted); margin-bottom: 8px; }
  .q-title { font-size: 16px; font-weight: 700; margin-bottom: 10px; }
  .ans-bad { background: rgba(239, 68, 68, 0.12); border: 1px solid rgba(239, 68, 68, 0.35); padding: 10px 12px; border-radius: 10px; font-size: 13px; margin-bottom: 8px; }
  .ans-ok { background: rgba(34, 197, 94, 0.12); border: 1px solid rgba(34, 197, 94, 0.35); padding: 10px 12px; border-radius: 10px; font-size: 13px; margin-bottom: 8px; }
  @media print {
    body { background: #fff; color: #111; padding: 12px; }
    .card, .q-item, .stat { background: #fff; border-color: #cbd5e1; }
    .muted { color: #475569; }
  }
`;

export function buildSessionAuditHtml(session: QuizSession): string {
  const summary = scoreQuizSession(session.questions, session.answers);
  const activeCategories = ALL_CATEGORIES.filter(
    (cat) => summary.byCategory[cat].total > 0
  );
  const generatedAt = new Date().toLocaleString("uz-UZ");

  const categoryRows = activeCategories
    .map((cat) => {
      const st = summary.byCategory[cat];
      const pctCat = st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0;
      return `
        <div class="bar-row">
          <div class="bar-meta">
            <span><strong>${escapeHtml(CATEGORY_META[cat].label)}</strong></span>
            <span>${st.correct}/${st.total} to‘g‘ri · ${st.score}/${st.maxScore} ball (${pctCat}%)</span>
          </div>
          <div class="bar-track"><div class="bar-fill" style="width:${pctCat}%"></div></div>
        </div>`;
    })
    .join("");

  const questionCards = session.questions
    .map((q, idx) => {
      const ans = session.answers[idx];
      const isCorrect = ans === q.c;
      const isBlank = ans === null;
      const statusBadge = isCorrect
        ? `<span class="ok"><strong>To‘g‘ri</strong></span>`
        : isBlank
          ? `<span class="muted"><strong>Bo‘sh</strong></span>`
          : `<span class="bad"><strong>Xato (${LETTERS[ans]})</strong></span>`;

      const wrongBlock =
        !isCorrect && !isBlank && ans !== null
          ? `<div class="ans-bad"><strong>Sizning javobingiz (${LETTERS[ans]}):</strong> ${escapeHtml(
              q.a[ans]
            )} — ${escapeHtml(q.rationales[ans])}</div>`
          : "";

      return `
        <article class="q-item">
          <div class="q-head">
            <span>#${idx + 1} · ${escapeHtml(
        q.dtmSubject ? DTM_SUBJECT_META[q.dtmSubject].label : CATEGORY_META[q.cat].label
      )} · ${escapeHtml(
        q.principle
      )}</span>
            ${statusBadge}
          </div>
          <div class="q-title">${escapeHtml(q.q)}</div>
          ${wrongBlock}
          <div class="ans-ok"><strong>To‘g‘ri javob (${LETTERS[q.c]}):</strong> ${escapeHtml(
        q.a[q.c]
      )}</div>
          <div class="muted"><strong>Izoh:</strong> ${escapeHtml(q.explanation)}</div>
        </article>`;
    })
    .join("");

  const eyebrowLabel =
    session.kind === "dtm"
      ? "O‘quv platformasi · DTM Trening Tahlil Hisoboti"
      : session.kind === "sertifikat"
        ? "O‘quv platformasi · Milliy Sertifikat Tahlil Hisoboti"
        : "O‘quv platformasi · Yakuniy Tahlil Hisoboti";

  return `<!doctype html>
<html lang="uz">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(session.title)} — Tahlil Hisoboti</title>
  <style>${SHARED_HTML_STYLES}</style>
</head>
<body>
  <main class="container">
    <section class="card">
      <p class="eyebrow">${eyebrowLabel}</p>
      <h1>${escapeHtml(session.title)}</h1>
      <p class="muted">Yaratilgan sana: ${escapeHtml(generatedAt)} · Sarflangan vaqt: ${escapeHtml(
    formatDuration(session.elapsedSeconds)
  )}</p>
      <div class="grid-4">
        <div class="stat">
          <div class="stat-label">Umumiy natija</div>
          <div class="stat-val gold">${summary.score} / ${summary.maxScore} (${summary.percentage}%)</div>
        </div>
        <div class="stat">
          <div class="stat-label">Baho darajasi</div>
          <div class="stat-val ${summary.passed ? "ok" : "bad"}">${escapeHtml(
    summary.gradeLabel
  )}</div>
        </div>
        <div class="stat">
          <div class="stat-label">To‘g‘ri / Xato</div>
          <div class="stat-val"><span class="ok">${summary.correct}</span> / <span class="bad">${
    summary.wrong
  }</span></div>
        </div>
        <div class="stat">
          <div class="stat-label">Bo‘sh qoldirilgan</div>
          <div class="stat-val">${summary.blank}</div>
        </div>
      </div>
    </section>

    <section class="card">
      <h2>Fanlar kesimidagi ko‘rsatkichlar</h2>
      ${categoryRows || `<p class="muted">Fanlar kesimi mavjud emas.</p>`}
    </section>

    <section>
      <h2>Savollar bo‘yicha batafsil tahlil (${session.questions.length} ta)</h2>
      ${questionCards}
    </section>
  </main>
</body>
</html>`;
}

export function buildAnalyticsDashboardHtml(
  history: readonly AttemptRecord[],
  wrongIdsCount: number
): string {
  const analytics = computeOverallAnalytics(history);
  const profile = computeCadetProfile(history);
  const generatedAt = new Date().toLocaleString("uz-UZ");

  const categoryRows = analytics.categoryAccuracy
    .map(
      (item) => `
      <div class="bar-row">
        <div class="bar-meta">
          <span><strong>${escapeHtml(CATEGORY_META[item.cat].label)}</strong></span>
          <span>${
            item.total > 0
              ? `${item.correct}/${item.total} to‘g‘ri (${item.accuracy}%)`
              : "Ma’lumot yo‘q"
          }</span>
        </div>
        <div class="bar-track"><div class="bar-fill" style="width:${item.accuracy}%"></div></div>
      </div>`
    )
    .join("");

  const historyRows =
    history.length === 0
      ? `<tr><td colspan="4" class="muted">Hali birorta test yakunlanmagan.</td></tr>`
      : history
          .map(
            (rec) => `
          <tr>
            <td><strong>${escapeHtml(rec.title)}</strong></td>
            <td>${escapeHtml(new Date(rec.completedAt).toLocaleString("uz-UZ"))}</td>
            <td>${rec.mode === "exam" ? "Imtihon rejimi" : "Darhol tahlil"} · ${escapeHtml(
              formatDuration(rec.elapsedSeconds)
            )}</td>
            <td><strong>${rec.score} / ${rec.maxScore} (${rec.percentage}%)</strong></td>
          </tr>`
          )
          .join("");

  return `<!doctype html>
<html lang="uz">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>O‘quv platformasi — Shaxsiy Tahlil Hisoboti</title>
  <style>${SHARED_HTML_STYLES}</style>
</head>
<body>
  <main class="container">
    <section class="card">
      <p class="eyebrow">O‘quv platformasi · Shaxsiy Tahlil va Statistika</p>
      <h1>${escapeHtml(profile.rank.title)} (${escapeHtml(profile.rank.badgeCode)})</h1>
      <p class="muted">Hisobot sanasi: ${escapeHtml(generatedAt)} · Jamg‘arilgan XP: ${
    profile.xp
  } XP · Keyingi unvongacha: ${profile.progressToNextPct}%</p>

      <div class="grid-4">
        <div class="stat">
          <div class="stat-label">Topshirilgan testlar</div>
          <div class="stat-val">${analytics.totalAttempts}</div>
        </div>
        <div class="stat">
          <div class="stat-label">O‘rtacha ko‘rsatkich</div>
          <div class="stat-val">${analytics.averagePercentage}%</div>
        </div>
        <div class="stat">
          <div class="stat-label">Eng yuqori natija</div>
          <div class="stat-val ok">${analytics.bestPercentage}%</div>
        </div>
        <div class="stat">
          <div class="stat-label">Xatolar fondi</div>
          <div class="stat-val gold">${wrongIdsCount}</div>
        </div>
      </div>
    </section>

    <section class="card">
      <h2>Fanlar kesimidagi aniqlik darajasi</h2>
      ${categoryRows}
    </section>

    <section class="card">
      <h2>Urinishlar tarixi (${history.length} ta)</h2>
      <table>
        <thead>
          <tr>
            <th>Sinov nomi</th>
            <th>Sana va vaqt</th>
            <th>Rejim va davomiylik</th>
            <th>Natija</th>
          </tr>
        </thead>
        <tbody>
          ${historyRows}
        </tbody>
      </table>
    </section>
  </main>
</body>
</html>`;
}

export function triggerHtmlDownload(filename: string, htmlContent: string): void {
  const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
