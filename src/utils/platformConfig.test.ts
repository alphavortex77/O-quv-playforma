import test from "node:test";
import assert from "node:assert/strict";
import {
  applyDraftPatch,
  BUILTIN_MEDIA_ASSETS,
  compileDesignCssVariables,
  computeSlideIndex,
  createDefaultAdminPermissions,
  createDefaultPlatformConfigState,
  createDefaultUserPermissions,
  hasAdminPermission,
  isDaytimeHour,
  isSafeMediaOrHttpUrl,
  publishDraftSnapshot,
  resolveNavigationItems,
  restoreVersionSnapshot,
  SITE_STYLES,
  getSiteStyleById,
  isValidSiteStyleId,
} from "./platformConfig.ts";

test("isSafeMediaOrHttpUrl permits safe local/https URLs and rejects javascript/data/traversal", () => {
  assert.equal(isSafeMediaOrHttpUrl("/src/assets/images/galaxy_blackhole_accretion_1795411737499.jpg"), true);
  assert.equal(isSafeMediaOrHttpUrl("/api/media/file/abc123.jpg"), true);
  assert.equal(isSafeMediaOrHttpUrl("https://example.com/banner.jpg"), true);
  assert.equal(isSafeMediaOrHttpUrl("javascript:alert(1)"), false);
  assert.equal(isSafeMediaOrHttpUrl("data:text/html,<script>alert(1)</script>"), false);
  assert.equal(isSafeMediaOrHttpUrl("/api/media/file/../../etc/passwd"), false);
  assert.equal(isSafeMediaOrHttpUrl(""), false);
});

test("hasAdminPermission grants OWNER full access, checks granular keys for ADMIN, and denies USER", () => {
  const userPerms = createDefaultUserPermissions();
  const adminPerms = createDefaultAdminPermissions();

  assert.equal(hasAdminPermission({ role: "OWNER", permissions: userPerms }, "manage_security"), true);
  assert.equal(hasAdminPermission({ role: "USER", permissions: createDefaultAdminPermissions() }, "manage_design"), false);
  assert.equal(hasAdminPermission({ role: "ADMIN", permissions: adminPerms }, "manage_design"), true);
  assert.equal(hasAdminPermission({ role: "ADMIN", permissions: adminPerms }, "manage_admins"), false);
});

test("draft, publish, and restore workflow tracks versions cleanly", () => {
  const initial = createDefaultPlatformConfigState();
  assert.equal(initial.published.version, 1);
  assert.equal(initial.published.content.siteBrandTitle, "O‘quv platformasi");
  assert.equal(initial.published.background.mode, "slideshow");

  const patched = applyDraftPatch(
    initial,
    {
      design: {
        ...initial.draft.design,
        primaryRgb: "#ff0088",
        cardRadiusPx: 28,
      },
      note: "Yangi neon dizayn",
    },
    "alpha"
  );

  assert.equal(patched.draft.design.primaryRgb, "#ff0088");
  assert.equal(patched.published.design.primaryRgb, "#2563eb");

  const published = publishDraftSnapshot(patched, "alpha");
  assert.equal(published.published.version, 2);
  assert.equal(published.published.design.primaryRgb, "#ff0088");
  assert.equal(published.previousSnapshots.length, 1);
  assert.equal(published.previousSnapshots[0].version, 1);

  const restored = restoreVersionSnapshot(published, 1, "alpha");
  assert.equal(restored.published.version, 3);
  assert.equal(restored.published.design.primaryRgb, "#2563eb");
  assert.equal(restored.previousSnapshots[0].version, 2);
});

test("resolveNavigationItems filters disabled features and preserves sort order", () => {
  const state = createDefaultPlatformConfigState();
  const filtered = resolveNavigationItems(state.published.navigation, {
    ...state.published.features,
    dtmEnabled: false,
  });
  assert.equal(filtered.some((i) => i.id === "dtm"), false);
  assert.equal(filtered[0].id, "platform");
});

test("computeSlideIndex & isDaytimeHour return valid bounded values", () => {
  assert.equal(computeSlideIndex(9, 2, "sequential", 1), 3);
  assert.equal(computeSlideIndex(9, 5, "manual", 4), 4);
  const r = computeSlideIndex(9, 3, "random", 2);
  assert.ok(r >= 0 && r < 9);

  assert.equal(isDaytimeHour(12, 7, 19), true);
  assert.equal(isDaytimeHour(22, 7, 19), false);
});

test("compileDesignCssVariables produces valid CSS custom properties and built-in media exists", () => {
  const state = createDefaultPlatformConfigState();
  const darkVars = compileDesignCssVariables(state.published.design);
  assert.equal(darkVars["--btn-grad-from"], "#2563eb");
  assert.equal(darkVars["--platform-card-radius"], "24px");

  const lightVars = compileDesignCssVariables(state.published.design, false);
  assert.equal(lightVars["--btn-grad-from"], "#2563eb");
  assert.equal(lightVars["--royal-neon-accent"], "#2563eb");
  assert.equal(lightVars["--royal-gold"], "#0284c7");
  assert.ok(BUILTIN_MEDIA_ASSETS.length >= 20);
});

test("SITE_STYLES contains 10 curated site styles starting with Airy and Danse", () => {
  assert.equal(SITE_STYLES.length, 10);
  const ids = SITE_STYLES.map((s) => s.id);
  assert.ok(ids.includes("airy"));
  assert.ok(ids.includes("danse"));
  assert.equal(new Set(ids).size, 10);
  assert.equal(createDefaultPlatformConfigState().published.design.siteStyle, "airy");
  assert.equal(isValidSiteStyleId("danse"), true);
  assert.equal(isValidSiteStyleId("unknown-style"), false);

  const danse = getSiteStyleById("danse");
  const danseVars = compileDesignCssVariables({
    ...createDefaultPlatformConfigState().published.design,
    siteStyle: "danse",
    primaryRgb: danse.primaryRgb,
    secondaryRgb: danse.secondaryRgb,
    accentGold: danse.accentGold,
    cardRadiusPx: danse.cardRadiusPx,
  });
  assert.ok(danseVars["--site-style-display-font"].includes("Outfit"));
  assert.equal(danseVars["--platform-card-radius"], "28px");
});
