import test from "node:test";
import assert from "node:assert/strict";
import { searchPlatformEntities } from "./platformSearch";

test("searchPlatformEntities returns core navigation suggestions on empty query", () => {
  const results = searchPlatformEntities("", 6);
  assert.equal(results.length, 6);
  assert.equal(results[0].targetView, "platform");
});

test("searchPlatformEntities finds DTM faculties and Milliy Sertifikat subjects", () => {
  const bioResults = searchPlatformEntities("Biologiya Kimyo", 6);
  assert.ok(bioResults.length > 0);
  assert.ok(bioResults.some((r) => r.targetView === "dtm"));

  const certResults = searchPlatformEntities("Fizika", 10);
  assert.ok(certResults.some((r) => r.targetView === "sertifikat"));
  assert.ok(certResults.some((r) => r.targetView === "dtm"));
});

test("searchPlatformEntities finds Akademik Modullar, Fan va Texnologiya, and Audio Kitoblar sections", () => {
  const stemResults = searchPlatformEntities("Fan va Texnologiya", 5);
  assert.ok(stemResults.some((r) => r.targetView === "qurollar"));

  const audioResults = searchPlatformEntities("Audio Kitoblar", 5);
  assert.ok(audioResults.some((r) => r.targetView === "audiobooks"));
});
