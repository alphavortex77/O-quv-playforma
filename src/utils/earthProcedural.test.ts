import test from "node:test";
import assert from "node:assert/strict";
import {
  computeEarthAlbedoRgb,
  computeEarthRotationStep,
  sampleEarthSurface,
} from "./earthProcedural";

test("sampleEarthSurface returns bounded elevation, cloud, and cityLight values", () => {
  for (let u = 0.05; u < 1; u += 0.15) {
    for (let v = 0.05; v < 1; v += 0.15) {
      const sample = sampleEarthSurface(u, v);
      assert.ok(sample.elevation >= -1 && sample.elevation <= 1);
      assert.ok(sample.cloud >= 0 && sample.cloud <= 1);
      assert.ok(sample.cityLight >= 0 && sample.cityLight <= 1);
    }
  }
});

test("computeEarthAlbedoRgb distinguishes ocean blue, vegetation, and polar ice", () => {
  const ocean = computeEarthAlbedoRgb(-0.6, 15, 0.5);
  assert.ok(ocean.b > ocean.r && ocean.b > ocean.g);

  const ice = computeEarthAlbedoRgb(0.2, 85, 0.5);
  assert.ok(ice.r > 210 && ice.g > 210 && ice.b > 220);

  const forest = computeEarthAlbedoRgb(0.25, 45, 0.85);
  assert.ok(forest.g >= forest.r);
});

test("computeEarthRotationStep halts rotation when prefers-reduced-motion is active", () => {
  const paused = computeEarthRotationStep(0.016, true);
  assert.equal(paused.planetDeltaY, 0);
  assert.equal(paused.cloudDeltaY, 0);

  const active = computeEarthRotationStep(0.05, false);
  assert.ok(active.planetDeltaY > 0 && active.planetDeltaY < 0.01);
  assert.ok(active.cloudDeltaY > active.planetDeltaY);
});
