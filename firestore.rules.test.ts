import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

test("firestore.rules structure enforces Eight Pillars invariants", () => {
  const rulesPath = fs.existsSync("firestore.rules")
    ? "firestore.rules"
    : "DRAFT_firestore.rules";
  const src = fs.readFileSync(rulesPath, "utf8");

  assert.match(src, /rules_version\s*=\s*'2'/);
  assert.match(src, /match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;/);
  assert.match(src, /request\.auth\.token\.email_verified == true/);
  assert.match(src, /isValidId\(/);
  assert.match(src, /isValidUserProfile\(/);
  assert.match(src, /isValidAttempt\(/);
  assert.match(src, /isAdmin\(/);
  assert.match(src, /isPlatformOwner\(/);
  assert.match(src, /incoming\(\)\.createdAt == request\.time/);
  assert.match(src, /affectedKeys\(\)\.hasOnly\(/);
  assert.match(src, /resource\.data\.uid == request\.auth\.uid/);
  assert.match(src, /existing\(\)\.role != 'OWNER'/);
});
