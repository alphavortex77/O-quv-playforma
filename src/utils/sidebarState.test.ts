import test from "node:test";
import assert from "node:assert/strict";
import {
  getContextualSubmenu,
  getViewDisplayMeta,
  isMilitarySectionView,
  loadPinnedViews,
  loadRecentViews,
  loadSidebarCollapsed,
  recordRecentView,
  saveSidebarCollapsed,
  togglePinnedView,
} from "./sidebarState";

function createMemoryStorage() {
  const map = new Map<string, string>();
  return {
    getItem(key: string) {
      return map.has(key) ? (map.get(key) ?? null) : null;
    },
    setItem(key: string, value: string) {
      map.set(key, value);
    },
  };
}

test("sidebar collapse state persists in storage", () => {
  const storage = createMemoryStorage();
  assert.equal(loadSidebarCollapsed(storage), false);
  saveSidebarCollapsed(storage, true);
  assert.equal(loadSidebarCollapsed(storage), true);
  saveSidebarCollapsed(storage, false);
  assert.equal(loadSidebarCollapsed(storage), false);
});

test("pinned and recent routes deduplicate and cap cleanly", () => {
  const storage = createMemoryStorage();
  const initial = loadPinnedViews(storage);
  assert.deepEqual(initial, ["platform", "home"]);

  const afterRemove = togglePinnedView(initial, "home");
  assert.deepEqual(afterRemove, ["platform"]);

  const afterAdd = togglePinnedView(afterRemove, "dtm");
  assert.deepEqual(afterAdd, ["dtm", "platform"]);

  let recent = loadRecentViews(storage);
  recent = recordRecentView(recent, "dtm");
  recent = recordRecentView(recent, "sertifikat");
  recent = recordRecentView(recent, "dashboard");
  recent = recordRecentView(recent, "dtm");
  assert.deepEqual(recent, ["dtm", "dashboard", "sertifikat"]);
});

test("contextual submenus resolve accurately for Harbiy Akademiya and DTM", () => {
  assert.equal(isMilitarySectionView("qurollar"), true);
  assert.equal(isMilitarySectionView("dtm"), false);

  const militarySub = getContextualSubmenu("home");
  assert.ok(militarySub.some((item) => item.targetView === "tickets"));
  assert.ok(militarySub.some((item) => item.targetView === "qurollar"));
  assert.ok(militarySub.some((item) => item.targetView === "academy-docs"));

  const dtmSub = getContextualSubmenu("dtm");
  assert.equal(dtmSub.length, 3);
  assert.equal(getViewDisplayMeta("tickets").parentView, "home");
});
