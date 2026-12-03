import type { SingleUserAccount } from "../types/quiz";

export interface AuthResult {
  ok: boolean;
  account?: SingleUserAccount;
  error?: string;
}

export function normalizeLogin(login: string): string {
  return login.trim().toLowerCase();
}

export function validateSimpleCredentials(
  login: string,
  password: string
): { valid: boolean; error?: string } {
  const cleanLogin = login.trim();
  const cleanPass = password.trim();
  if (cleanLogin.length < 3) {
    return { valid: false, error: "Login kamida 3 ta belgidan iborat bo‘lishi kerak." };
  }
  if (cleanPass.length < 3) {
    return { valid: false, error: "Parol kamida 3 ta belgidan iborat bo‘lishi kerak." };
  }
  return { valid: true };
}

export function registerSingleAccount(
  existingAccount: SingleUserAccount | null,
  input: { login: string; password: string; fullName?: string }
): AuthResult {
  if (existingAccount !== null) {
    return {
      ok: false,
      error: `Ushbu qurilmada 1 ta foydalanuvchi (${existingAccount.login}) allaqachon ro‘yxatdan o‘tgan. Qoidaga ko‘ra faqat 1 kishi ro‘yxatdan o‘tishi mumkin.`,
    };
  }

  const check = validateSimpleCredentials(input.login, input.password);
  if (!check.valid) {
    return { ok: false, error: check.error };
  }

  const cleanLogin = input.login.trim();
  const cleanName = (input.fullName ?? "").trim() || cleanLogin;

  return {
    ok: true,
    account: {
      login: cleanLogin,
      password: input.password.trim(),
      fullName: cleanName,
      registeredAt: Date.now(),
    },
  };
}

export function loginWithSingleAccount(
  existingAccount: SingleUserAccount | null,
  input: { login: string; password: string }
): AuthResult {
  if (!existingAccount) {
    return {
      ok: false,
      error: "Hali hisob yaratilmagan. Avval «Ro‘yxatdan o‘tish» bo‘limidan 1 ta hisob yarating.",
    };
  }

  const enteredLogin = normalizeLogin(input.login);
  const storedLogin = normalizeLogin(existingAccount.login);
  const enteredPass = input.password.trim();

  if (enteredLogin !== storedLogin || enteredPass !== existingAccount.password) {
    return {
      ok: false,
      error: "Login yoki parol noto‘g‘ri kiritildi.",
    };
  }

  return { ok: true, account: existingAccount };
}

export function updateSingleAccountProfile(
  existingAccount: SingleUserAccount | null,
  input: {
    fullName: string;
    login: string;
    password?: string;
    targetTrack?: string;
  }
): AuthResult {
  const cleanLogin = input.login.trim();
  const cleanFullName = input.fullName.trim();
  const cleanPass = (input.password ?? "").trim();
  const cleanTrack = (input.targetTrack ?? "").trim();

  if (cleanLogin.length < 3) {
    return {
      ok: false,
      error: "Login kamida 3 ta belgidan iborat bo‘lishi kerak.",
    };
  }

  if (existingAccount === null) {
    if (cleanPass.length < 3) {
      return {
        ok: false,
        error: "Yangi profil yaratish uchun parol kamida 3 ta belgidan iborat bo‘lishi kerak.",
      };
    }
    return {
      ok: true,
      account: {
        login: cleanLogin,
        password: cleanPass,
        fullName: cleanFullName || cleanLogin,
        registeredAt: Date.now(),
        targetTrack: cleanTrack || undefined,
      },
    };
  }

  if (cleanPass.length > 0 && cleanPass.length < 3) {
    return {
      ok: false,
      error: "Yangi parol kamida 3 ta belgidan iborat bo‘lishi kerak.",
    };
  }

  return {
    ok: true,
    account: {
      ...existingAccount,
      login: cleanLogin,
      fullName: cleanFullName || cleanLogin,
      password: cleanPass.length >= 3 ? cleanPass : existingAccount.password,
      targetTrack: cleanTrack || undefined,
    },
  };
}
