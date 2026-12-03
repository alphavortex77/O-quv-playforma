import test from "node:test";
import assert from "node:assert/strict";
import { buildPaginationItems } from "./pagination.ts";

test("buildPaginationItems returns full range for small page counts", () => {
  assert.deepEqual(buildPaginationItems(1, 1), [1]);
  assert.deepEqual(buildPaginationItems(3, 5), [1, 2, 3, 4, 5]);
  assert.deepEqual(buildPaginationItems(4, 7), [1, 2, 3, 4, 5, 6, 7]);
});

test("buildPaginationItems inserts left/right ellipsis cleanly for large page counts", () => {
  assert.deepEqual(buildPaginationItems(1, 20), [1, 2, "ellipsis-right", 20]);
  assert.deepEqual(buildPaginationItems(10, 20), [
    1,
    "ellipsis-left",
    9,
    10,
    11,
    "ellipsis-right",
    20,
  ]);
  assert.deepEqual(buildPaginationItems(20, 20), [1, "ellipsis-left", 19, 20]);
});
