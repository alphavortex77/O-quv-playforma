export interface EarthSample {
  /** Elevation value in [-1, 1]; > 0 is land, <= 0 is ocean */
  elevation: number;
  /** Cloud density in [0, 1] */
  cloud: number;
  /** Urban night-light intensity in [0, 1] */
  cityLight: number;
}

export interface RgbTuple {
  r: number;
  g: number;
  b: number;
}

/** Deterministic 2D hash in [0, 1) */
function hash2(ix: number, iy: number): number {
  const n = Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

/** Smooth 2D value noise in [0, 1] */
export function valueNoise2D(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;

  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);

  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);

  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

/** Seamless spherical 3D-projected FBM sampled from equirectangular (u, v) */
export function sphericalFbm(
  lonRad: number,
  latRad: number,
  scale: number,
  octaves = 4
): number {
  const cosLat = Math.cos(latRad);
  const sx = cosLat * Math.cos(lonRad) * scale;
  const sy = Math.sin(latRad) * scale;
  const sz = cosLat * Math.sin(lonRad) * scale;

  let value = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;

  for (let i = 0; i < octaves; i++) {
    const n1 = valueNoise2D(sx * freq + sz * freq * 0.67 + i * 17.3, sy * freq + sz * freq * 0.43 - i * 11.7);
    const n2 = valueNoise2D(sz * freq - sx * freq * 0.52 + i * 29.1, sy * freq * 1.13 + sx * freq * 0.31);
    value += ((n1 + n2) * 0.5) * amp;
    norm += amp;
    amp *= 0.5;
    freq *= 2.04;
  }

  return norm > 0 ? value / norm : 0.5;
}

interface EllipticalLobe {
  lon: number; // degrees [-180, 180]
  lat: number; // degrees [-90, 90]
  rx: number;  // degrees
  ry: number;  // degrees
  weight: number;
}

/** Realistic continental macro-masses (degrees) for authentic silhouette */
const CONTINENT_LOBES: readonly EllipticalLobe[] = [
  // North America
  { lon: -105, lat: 48, rx: 28, ry: 17, weight: 0.92 },
  { lon: -94, lat: 36, rx: 20, ry: 13, weight: 0.78 },
  { lon: -124, lat: 56, rx: 18, ry: 11, weight: 0.72 },
  { lon: -98, lat: 21, rx: 9, ry: 9, weight: 0.64 },
  // Greenland
  { lon: -42, lat: 72, rx: 14, ry: 9, weight: 0.86 },
  // South America
  { lon: -61, lat: -8, rx: 16, ry: 14, weight: 0.94 },
  { lon: -56, lat: -22, rx: 13, ry: 13, weight: 0.82 },
  { lon: -68, lat: -39, rx: 7, ry: 14, weight: 0.75 },
  // Europe & Scandinavia
  { lon: 14, lat: 49, rx: 17, ry: 9, weight: 0.84 },
  { lon: 16, lat: 62, rx: 11, ry: 8, weight: 0.76 },
  { lon: -4, lat: 40, rx: 7, ry: 5, weight: 0.72 },
  // Africa
  { lon: 16, lat: 17, rx: 24, ry: 15, weight: 0.95 },
  { lon: 25, lat: -6, rx: 14, ry: 16, weight: 0.88 },
  { lon: 24, lat: -24, rx: 10, ry: 11, weight: 0.84 },
  { lon: 47, lat: -19, rx: 4, ry: 6, weight: 0.68 },
  // Asia & Central Asia (including Uzbekistan region)
  { lon: 64, lat: 42, rx: 22, ry: 14, weight: 0.88 },
  { lon: 92, lat: 54, rx: 42, ry: 16, weight: 0.96 },
  { lon: 104, lat: 34, rx: 24, ry: 15, weight: 0.92 },
  { lon: 78, lat: 21, rx: 11, ry: 12, weight: 0.85 },
  { lon: 47, lat: 26, rx: 12, ry: 10, weight: 0.82 },
  { lon: 135, lat: 60, rx: 22, ry: 10, weight: 0.78 },
  { lon: 139, lat: 36, rx: 5, ry: 7, weight: 0.68 },
  { lon: 114, lat: -1, rx: 11, ry: 6, weight: 0.62 },
  // Australia & New Zealand
  { lon: 134, lat: -25, rx: 19, ry: 11, weight: 0.92 },
  { lon: 172, lat: -42, rx: 4, ry: 6, weight: 0.62 },
  // Antarctica
  { lon: 0, lat: -83, rx: 180, ry: 11, weight: 0.98 },
];

/** Evaluates realistic land elevation at normalized UV coordinates (u in [0,1], v in [0,1]) */
export function sampleEarthSurface(u: number, v: number): EarthSample {
  const lonDeg = u * 360 - 180;
  const latDeg = 90 - v * 180;
  const lonRad = (lonDeg * Math.PI) / 180;
  const latRad = (latDeg * Math.PI) / 180;

  // Domain-warp sampling coordinates for authentic fractal coastlines, peninsulas & islands
  const warpLon = (sphericalFbm(lonRad + 3.1, latRad + 1.7, 2.8, 3) - 0.5) * 26;
  const warpLat = (sphericalFbm(lonRad - 2.4, latRad - 1.3, 2.8, 3) - 0.5) * 18;
  const sampleLonDeg = lonDeg + warpLon;
  const sampleLatDeg = Math.max(-89.5, Math.min(89.5, latDeg + warpLat));

  let continentField = 0;
  for (let i = 0; i < CONTINENT_LOBES.length; i++) {
    const lobe = CONTINENT_LOBES[i];
    let dLon = Math.abs(sampleLonDeg - lobe.lon);
    if (dLon > 180) dLon = 360 - dLon;
    const dLat = sampleLatDeg - lobe.lat;
    const normDistSq = (dLon / lobe.rx) ** 2 + (dLat / lobe.ry) ** 2;
    if (normDistSq < 2.6) {
      const influence = lobe.weight * Math.exp(-normDistSq * 1.12);
      if (influence > continentField) {
        continentField = influence;
      } else {
        continentField = Math.min(1.12, continentField + influence * 0.24);
      }
    }
  }

  const macroNoise = sphericalFbm(lonRad, latRad, 3.1, 4);
  const detailNoise = sphericalFbm(lonRad + 1.4, latRad - 0.7, 9.5, 4);
  const ridgeSignal = 1 - Math.abs(sphericalFbm(lonRad - 0.9, latRad + 2.2, 6.2, 3) * 2 - 1);
  const rawElevation =
    continentField * 0.72 +
    (macroNoise - 0.48) * 0.68 +
    (detailNoise - 0.5) * 0.34 +
    (continentField > 0.35 ? (ridgeSignal - 0.55) * 0.26 : 0);
  const elevation = Math.max(-1, Math.min(1, (rawElevation - 0.40) * 2.1));

  // Subtle realistic swirling atmospheric cloud bands (Trade winds + mid-latitude cyclones)
  const swirlLon = lonRad + Math.sin(latRad * 3.1) * 0.38;
  const cloudMacro = sphericalFbm(swirlLon * 1.2 + 2.3, latRad * 1.1, 4.2, 4);
  const cloudDetail = sphericalFbm(swirlLon * 2.2 - 0.9, latRad * 1.4, 10.5, 3);
  const latBandFactor = 0.86 + 0.22 * Math.cos(latRad * 2.2);
  const rawCloud = (cloudMacro * 0.68 + cloudDetail * 0.32) * latBandFactor;
  const cloud = Math.max(0, Math.min(1, (rawCloud - 0.51) * 3.2));

  // Subtle warm city lights on populated coastal / continental lowlands (not Antarctica/high oceans)
  let cityLight = 0;
  if (elevation > 0.02 && elevation < 0.56 && latDeg > -55 && latDeg < 66) {
    const urbanCluster = sphericalFbm(lonRad + 4.1, latRad + 1.8, 17.0, 2);
    const corridorBoost =
      (latDeg > 20 && latDeg < 58 && lonDeg > -12 && lonDeg < 138 ? 0.14 : 0) +
      (latDeg > 24 && latDeg < 50 && lonDeg > -125 && lonDeg < -68 ? 0.12 : 0);
    const signal = urbanCluster + corridorBoost - 0.66;
    if (signal > 0) {
      cityLight = Math.min(1, signal * 3.4);
    }
  }

  return { elevation, cloud, cityLight };
}

/** Computes realistic natural surface RGB color from elevation, latitude, and moisture noise */
export function computeEarthAlbedoRgb(
  elevation: number,
  latDeg: number,
  moisture: number
): RgbTuple {
  const absLat = Math.abs(latDeg);

  // Polar ice / snow caps
  if (absLat > 75 + (moisture - 0.5) * 9) {
    return { r: 228, g: 238, b: 249 };
  }

  // Ocean bathymetry with realistic deep-blue abyss and turquoise continental shelf
  if (elevation <= 0) {
    const depth = Math.min(1, Math.abs(elevation));
    const shelf = Math.max(0, 1 - depth * 4.5);
    return {
      r: Math.round(7 + shelf * 24),
      g: Math.round(28 + (1 - depth) * 44 + shelf * 52),
      b: Math.round(74 + (1 - depth) * 64 + shelf * 42),
    };
  }

  // High alpine mountain ridges (realistic snowline outside equatorial desert belts)
  if (absLat > 28 && elevation > 0.80) {
    const snowMix = Math.min(1, (elevation - 0.80) * 4.5);
    return {
      r: Math.round(136 + snowMix * 92),
      g: Math.round(130 + snowMix * 102),
      b: Math.round(118 + snowMix * 120),
    };
  }

  // Continental biome shading (arid belt vs temperate/tropical vegetation)
  const aridityNorm = (absLat - 25) / 13;
  const subtropicalAridity = Math.exp(-(aridityNorm * aridityNorm));
  const desertFactor = Math.max(0, Math.min(1, subtropicalAridity * 0.82 + (0.53 - moisture) * 0.88));

  const lushR = 34 + elevation * 44;
  const lushG = 86 + elevation * 34;
  const lushB = 48 + elevation * 22;

  const aridR = 172 + elevation * 24;
  const aridG = 142 + elevation * 18;
  const aridB = 98 + elevation * 16;

  return {
    r: Math.round(lushR + (aridR - lushR) * desertFactor),
    g: Math.round(lushG + (aridG - lushG) * desertFactor),
    b: Math.round(lushB + (aridB - lushB) * desertFactor),
  };
}

/** Angular velocity helper respecting prefers-reduced-motion */
export function computeEarthRotationStep(
  deltaSeconds: number,
  reducedMotion: boolean
): { planetDeltaY: number; cloudDeltaY: number } {
  if (reducedMotion || deltaSeconds <= 0) {
    return { planetDeltaY: 0, cloudDeltaY: 0 };
  }
  const clampedDelta = Math.min(0.1, deltaSeconds);
  return {
    planetDeltaY: clampedDelta * 0.042, // dignified slow rotation (~150s per revolution)
    cloudDeltaY: clampedDelta * 0.056,  // clouds drift subtly faster
  };
}
