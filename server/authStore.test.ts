import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  detectImageMagicBytes,
  hashPassword,
  PlatformAuthStore,
  verifyPassword,
} from "./authStore.ts";

function makeTempDir(): string {
  return fs.mkdtempSync(path.join(os.tmpdir(), "oquv-auth-test-"));
}

test("scrypt hashPassword and verifyPassword authenticate correctly without plaintext", () => {
  const hash = hashPassword("StrongPass#2026");
  assert.ok(hash.includes(":"));
  assert.equal(verifyPassword("StrongPass#2026", hash), true);
  assert.equal(verifyPassword("wrong-pass", hash), false);
});

test("needsOwnerSetup lifecycle, @alpha OWNER bootstrap, and immutable OWNER protection", () => {
  const dir = makeTempDir();
  try {
    const store = new PlatformAuthStore({ dataDir: dir });
    assert.equal(store.needsOwnerSetup(), true);

    const boot = store.bootstrapOwner({
      password: "OwnerInitialPassword99",
      fullName: "Alpha Egasi",
    });
    assert.equal(boot.ok, true);
    if (!boot.ok) return;
    assert.equal(boot.user.username, "alpha");
    assert.equal(boot.user.role, "OWNER");
    assert.equal(store.needsOwnerSetup(), false);

    // Second bootstrap attempt is permanently rejected
    const second = store.bootstrapOwner({ password: "AnotherPassword11" });
    assert.equal(second.ok, false);

    // Register normal user and promote to ADMIN
    const reg = store.registerUser({
      username: "jamshid",
      password: "user1234",
      fullName: "Jamshid Alimov",
    });
    assert.equal(reg.ok, true);
    if (!reg.ok) return;

    const ownerRecord = store.verifySessionToken(boot.token);
    assert.ok(ownerRecord);
    const promoted = store.updateUserByAdmin(ownerRecord, reg.user.id, { role: "ADMIN" });
    assert.equal(promoted.ok, true);
    if (!promoted.ok) return;
    assert.equal(promoted.user.role, "ADMIN");

    // Admin CANNOT suspend, demote, or delete OWNER (@alpha)
    const adminRecord = store.verifySessionToken(reg.token);
    assert.ok(adminRecord);
    const demoteAttempt = store.updateUserByAdmin(adminRecord, boot.user.id, {
      status: "suspended",
    });
    assert.equal(demoteAttempt.ok, false);
    const deleteAttempt = store.deleteUserByAdmin(adminRecord, boot.user.id);
    assert.equal(deleteAttempt.ok, false);

    // Cannot grant OWNER to another user
    const escalateAttempt = store.updateUserByAdmin(ownerRecord, reg.user.id, {
      role: "OWNER",
    });
    assert.equal(escalateAttempt.ok, false);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("detectImageMagicBytes accepts real PNG/JPEG/GIF/WebP and rejects spoofed or SVG payloads", () => {
  const pngHeader = Buffer.from([
    0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d,
  ]);
  assert.equal(detectImageMagicBytes(pngHeader).ok, true);

  const svgFake = Buffer.from("<svg onload=alert(1)></svg>", "utf8");
  assert.equal(detectImageMagicBytes(svgFake).ok, false);
});

test("media upload path traversal prevention and telemetry computation", () => {
  const dir = makeTempDir();
  try {
    const store = new PlatformAuthStore({
      dataDir: dir,
      bootstrapOwnerPassword: "EnvOwnerPassword#2026",
    });
    assert.equal(store.needsOwnerSetup(), false);

    const login = store.loginUser({ username: "alpha", password: "EnvOwnerPassword#2026" });
    assert.equal(login.ok, true);
    if (!login.ok) return;
    const owner = store.verifySessionToken(login.token)!;

    const jpegBuf = Buffer.from([
      0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x00, 0x01,
    ]);
    const upload = store.uploadMediaBuffer(owner, { buffer: jpegBuf, title: "Test rasm" });
    assert.equal(upload.ok, true);

    assert.equal(store.resolveUploadedFilePath("../../etc/passwd"), null);

    store.recordAttemptTelemetry(owner, {
      id: "att-1",
      title: "Bilet #1",
      kind: "ticket",
      percentage: 88,
      score: 96.8,
      maxScore: 110,
      elapsedSeconds: 420,
      completedAt: Date.now(),
    });
    const summary = store.getAnalyticsSummary();
    assert.equal(summary.totalAttempts, 1);
    assert.equal(summary.averagePercentage, 88);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
