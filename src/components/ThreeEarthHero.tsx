import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  computeEarthAlbedoRgb,
  computeEarthRotationStep,
  sampleEarthSurface,
  sphericalFbm,
} from "../utils/earthProcedural";

interface ThreeEarthHeroProps {
  /** Fallback visual if WebGL context is unavailable */
  fallbackImageUrl?: string;
  className?: string;
}

const ATMOSPHERE_VERTEX_SHADER = `
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const ATMOSPHERE_FRAGMENT_SHADER = `
  uniform vec3 uSunDir;
  uniform vec3 uGlowColor;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;

  void main() {
    vec3 n = normalize(vNormalWorld);
    vec3 v = normalize(vViewDir);
    float rim = pow(clamp(-dot(n, v) / 0.46, 0.0, 1.0), 2.5);
    float sunFacing = smoothstep(-0.35, 0.65, dot(n, normalize(uSunDir)));
    float intensity = rim * (0.24 + 0.76 * sunFacing);
    gl_FragColor = vec4(uGlowColor, intensity * 0.65);
  }
`;

const DAY_NIGHT_SURFACE_VERTEX = `
  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const DAY_NIGHT_SURFACE_FRAGMENT = `
  uniform sampler2D uAlbedoMap;
  uniform sampler2D uNightMap;
  uniform sampler2D uMaskMap;
  uniform vec3 uSunDir;

  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;

  void main() {
    vec3 n = normalize(vNormalWorld);
    vec3 l = normalize(uSunDir);
    vec3 v = normalize(vViewDir);

    vec3 albedo = texture2D(uAlbedoMap, vUv).rgb;
    vec3 nightLights = texture2D(uNightMap, vUv).rgb;
    vec2 landOcean = texture2D(uMaskMap, vUv).rg; // r = ocean specular mask, g = height relief

    // Finite-difference micro relief perturbation along UV gradients
    float ndotl = dot(n, l);
    float dayFactor = smoothstep(-0.16, 0.28, ndotl);
    float twilightZone = smoothstep(-0.26, 0.02, ndotl) * (1.0 - smoothstep(0.02, 0.34, ndotl));
    float nightFactor = smoothstep(0.12, -0.26, ndotl);

    // Subtle ocean specular highlight from sunlight
    vec3 halfVec = normalize(l + v);
    float spec = pow(max(dot(n, halfVec), 0.0), 42.0) * landOcean.r * 0.42 * dayFactor;

    // Gentle blue cosmic fill light on the shadowed limb
    float reliefShade = 0.86 + 0.26 * landOcean.g;
    vec3 dayColor = albedo * reliefShade * (0.14 + 0.96 * max(ndotl, 0.0));
    dayColor += vec3(0.75, 0.88, 1.0) * spec;

    // Warm horizon scattering along twilight terminator
    dayColor += vec3(0.42, 0.56, 0.88) * twilightZone * 0.14;

    // Soft ambient navy floor on night hemisphere + golden city lights
    vec3 nightBase = albedo * vec3(0.06, 0.09, 0.16);
    vec3 nightEmissive = nightLights * nightFactor * 1.15;

    // Delicate atmospheric limb tint
    float fresnel = pow(clamp(1.0 - max(dot(n, v), 0.0), 0.0, 1.0), 3.6);
    vec3 atmosRim = vec3(0.26, 0.62, 0.98) * fresnel * (0.22 + 0.58 * dayFactor);

    vec3 finalColor = mix(nightBase, dayColor, dayFactor) + nightEmissive + atmosRim;
    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

function generateProceduralEarthTextures(width: number, height: number): {
  albedoTex: THREE.DataTexture;
  nightTex: THREE.DataTexture;
  maskTex: THREE.DataTexture;
  cloudTex: THREE.DataTexture;
} {
  const pixelCount = width * height;
  const albedoData = new Uint8Array(pixelCount * 4);
  const nightData = new Uint8Array(pixelCount * 4);
  const maskData = new Uint8Array(pixelCount * 4);

  const cloudW = Math.round(width * 0.75);
  const cloudH = Math.round(height * 0.75);
  const cloudData = new Uint8Array(cloudW * cloudH * 4);

  for (let y = 0; y < height; y++) {
    const v = (y + 0.5) / height;
    const latDeg = 90 - v * 180;
    const latRad = (latDeg * Math.PI) / 180;

    for (let x = 0; x < width; x++) {
      const u = (x + 0.5) / width;
      const lonDeg = u * 360 - 180;
      const lonRad = (lonDeg * Math.PI) / 180;

      const sample = sampleEarthSurface(u, v);
      const moisture = sphericalFbm(lonRad + 0.8, latRad - 0.5, 4.1, 3);
      const rgb = computeEarthAlbedoRgb(sample.elevation, latDeg, moisture);

      const idx = (y * width + x) * 4;
      albedoData[idx] = rgb.r;
      albedoData[idx + 1] = rgb.g;
      albedoData[idx + 2] = rgb.b;
      albedoData[idx + 3] = 255;

      // Night city lights: warm amber-gold speckles
      const lightAmp = Math.round(sample.cityLight * 255);
      nightData[idx] = lightAmp;
      nightData[idx + 1] = Math.round(lightAmp * 0.78);
      nightData[idx + 2] = Math.round(lightAmp * 0.42);
      nightData[idx + 3] = 255;

      // Mask texture: R = ocean specular mask, G = relief height
      const isOcean = sample.elevation <= 0;
      maskData[idx] = isOcean ? 235 : 22;
      maskData[idx + 1] = Math.round(
        Math.max(0, Math.min(1, (sample.elevation + 1) * 0.5)) * 255
      );
      maskData[idx + 2] = 0;
      maskData[idx + 3] = 255;
    }
  }

  for (let y = 0; y < cloudH; y++) {
    const v = (y + 0.5) / cloudH;
    for (let x = 0; x < cloudW; x++) {
      const u = (x + 0.5) / cloudW;
      const sample = sampleEarthSurface(u, v);
      const alpha = Math.round(Math.pow(sample.cloud, 1.15) * 215);
      const idx = (y * cloudW + x) * 4;
      cloudData[idx] = 242;
      cloudData[idx + 1] = 247;
      cloudData[idx + 2] = 255;
      cloudData[idx + 3] = alpha;
    }
  }

  const albedoTex = new THREE.DataTexture(albedoData, width, height, THREE.RGBAFormat);
  albedoTex.wrapS = THREE.RepeatWrapping;
  albedoTex.wrapT = THREE.ClampToEdgeWrapping;
  albedoTex.magFilter = THREE.LinearFilter;
  albedoTex.minFilter = THREE.LinearMipmapLinearFilter;
  albedoTex.generateMipmaps = true;
  albedoTex.flipY = true;
  albedoTex.needsUpdate = true;

  const nightTex = new THREE.DataTexture(nightData, width, height, THREE.RGBAFormat);
  nightTex.wrapS = THREE.RepeatWrapping;
  nightTex.wrapT = THREE.ClampToEdgeWrapping;
  nightTex.magFilter = THREE.LinearFilter;
  nightTex.minFilter = THREE.LinearFilter;
  nightTex.flipY = true;
  nightTex.needsUpdate = true;

  const maskTex = new THREE.DataTexture(maskData, width, height, THREE.RGBAFormat);
  maskTex.wrapS = THREE.RepeatWrapping;
  maskTex.wrapT = THREE.ClampToEdgeWrapping;
  maskTex.magFilter = THREE.LinearFilter;
  maskTex.minFilter = THREE.LinearFilter;
  maskTex.flipY = true;
  maskTex.needsUpdate = true;

  const cloudTex = new THREE.DataTexture(cloudData, cloudW, cloudH, THREE.RGBAFormat);
  cloudTex.wrapS = THREE.RepeatWrapping;
  cloudTex.wrapT = THREE.ClampToEdgeWrapping;
  cloudTex.magFilter = THREE.LinearFilter;
  cloudTex.minFilter = THREE.LinearFilter;
  cloudTex.flipY = true;
  cloudTex.needsUpdate = true;

  return { albedoTex, nightTex, maskTex, cloudTex };
}

export function ThreeEarthHero({
  fallbackImageUrl = "/src/assets/images/galactic_education_planet_1795510678212.jpg",
  className = "",
}: ThreeEarthHeroProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== "undefined"
      ? Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches)
      : false
  );
  const reducedMotionRef = useRef(reducedMotion);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  // Listen dynamically to prefers-reduced-motion changes
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      setReducedMotion(mq.matches);
      reducedMotionRef.current = mq.matches;
    };
    syncMotion();
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", syncMotion);
      return () => mq.removeEventListener("change", syncMotion);
    }
    return undefined;
  }, []);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    let rafId = 0;
    let softwareTimer = 0;
    let disposed = false;

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const gl = renderer.getContext();
    let rendererStr = "";
    try {
      const dbg = gl.getExtension("WEBGL_debug_renderer_info");
      rendererStr = String(
        dbg
          ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)
          : gl.getParameter(gl.RENDERER) || ""
      );
    } catch {
      rendererStr = String(gl.getParameter(gl.RENDERER) || "");
    }
    const isSoftwareGl = /SwiftShader|llvmpipe|Software|Mesa/i.test(rendererStr);
    const isNarrowMobile = (container.clientWidth || window.innerWidth) < 640;

    const width = Math.max(260, container.clientWidth || 680);
    const height = Math.max(260, container.clientHeight || 680);

    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, isNarrowMobile ? 1.5 : 2)
    );
    renderer.setSize(width, height, false);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    renderer.domElement.setAttribute("aria-label", "3D Yer sayyorasi modeli");

    const onContextLost = (e: Event) => {
      e.preventDefault();
      if (rafId) cancelAnimationFrame(rafId);
      if (softwareTimer) clearTimeout(softwareTimer);
    };
    const onContextRestored = () => {
      if (!disposed && renderer && scene && camera) {
        renderer.render(scene, camera);
      }
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);
    renderer.domElement.addEventListener("webglcontextrestored", onContextRestored);

    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 60);
    camera.position.set(0, 0.14, 3.72);
    camera.lookAt(0, 0, 0);

    const sunDir = new THREE.Vector3(1.15, 0.42, 0.95).normalize();

    // Texture resolution calibrated cleanly for fast startup & sharp continent coastlines
    const texWidth = isSoftwareGl || isNarrowMobile ? 640 : 960;
    const texHeight = isSoftwareGl || isNarrowMobile ? 320 : 480;
    const { albedoTex, nightTex, maskTex, cloudTex } = generateProceduralEarthTextures(
      texWidth,
      texHeight
    );
    textures.push(albedoTex, nightTex, maskTex, cloudTex);

    const earthTiltGroup = new THREE.Group();
    earthTiltGroup.rotation.z = THREE.MathUtils.degToRad(23.4);
    earthTiltGroup.rotation.x = THREE.MathUtils.degToRad(9.0);
    scene.add(earthTiltGroup);

    const segments = isSoftwareGl ? 48 : 72;

    // 1. Primary Earth Sphere (Day Continents, Oceans + Night City Lights Terminator)
    const earthGeo = new THREE.SphereGeometry(1.0, segments, segments);
    const earthMat = new THREE.ShaderMaterial({
      vertexShader: DAY_NIGHT_SURFACE_VERTEX,
      fragmentShader: DAY_NIGHT_SURFACE_FRAGMENT,
      uniforms: {
        uAlbedoMap: { value: albedoTex },
        uNightMap: { value: nightTex },
        uMaskMap: { value: maskTex },
        uSunDir: { value: sunDir },
      },
    });
    geometries.push(earthGeo);
    materials.push(earthMat);

    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    // Start facing Central Asia / Afro-Eurasia cleanly
    earthMesh.rotation.y = THREE.MathUtils.degToRad(-112);
    earthTiltGroup.add(earthMesh);

    // 2. Separate Cloud Sphere Layer
    const cloudGeo = new THREE.SphereGeometry(1.015, segments, Math.round(segments * 0.75));
    const cloudMat = new THREE.MeshBasicMaterial({
      map: cloudTex,
      transparent: true,
      opacity: 0.46,
      depthWrite: false,
    });
    geometries.push(cloudGeo);
    materials.push(cloudMat);

    const cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
    cloudMesh.rotation.y = THREE.MathUtils.degToRad(-98);
    earthTiltGroup.add(cloudMesh);

    // 3. Soft Blue Atmospheric Rim Glow Shader
    const atmosGeo = new THREE.SphereGeometry(1.11, segments, Math.round(segments * 0.75));
    const atmosMat = new THREE.ShaderMaterial({
      vertexShader: ATMOSPHERE_VERTEX_SHADER,
      fragmentShader: ATMOSPHERE_FRAGMENT_SHADER,
      uniforms: {
        uSunDir: { value: sunDir },
        uGlowColor: { value: new THREE.Color(0x4f9cf9) },
      },
      side: THREE.BackSide,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    geometries.push(atmosGeo);
    materials.push(atmosMat);

    const atmosMesh = new THREE.Mesh(atmosGeo, atmosMat);
    scene.add(atmosMesh);

    // 4. Subtle Restrained Orbital Academic Meridian Ring
    const orbitGeo = new THREE.TorusGeometry(1.24, 0.0045, 10, 128);
    const orbitMat = new THREE.MeshBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.24,
    });
    geometries.push(orbitGeo);
    materials.push(orbitMat);

    const orbitRing = new THREE.Mesh(orbitGeo, orbitMat);
    orbitRing.rotation.x = THREE.MathUtils.degToRad(74);
    orbitRing.rotation.y = THREE.MathUtils.degToRad(-16);
    scene.add(orbitRing);

    // Subtle pointer drag inspection
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const renderNow = () => {
      if (disposed || !renderer || !scene || !camera) return;
      renderer.render(scene, camera);
    };

    const handlePointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const handlePointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      earthMesh.rotation.y += dx * 0.0055;
      cloudMesh.rotation.y += dx * 0.0062;
      earthTiltGroup.rotation.x = THREE.MathUtils.clamp(
        earthTiltGroup.rotation.x + dy * 0.003,
        -0.45,
        0.55
      );
      if (reducedMotionRef.current) {
        renderNow();
      }
    };
    const handlePointerUp = () => {
      dragging = false;
    };

    renderer.domElement.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);

    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const w = Math.max(260, container.clientWidth);
      const h = Math.max(260, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      renderNow();
    };
    window.addEventListener("resize", handleResize);

    // Render initial stabilized frame cleanly
    renderNow();

    let lastTimestamp = performance.now();

    const stepAnimation = (now: number) => {
      if (disposed) return;
      const dt = Math.max(0, (now - lastTimestamp) / 1000);
      lastTimestamp = now;

      if (!dragging) {
        const { planetDeltaY, cloudDeltaY } = computeEarthRotationStep(
          dt,
          reducedMotionRef.current
        );
        if (planetDeltaY !== 0) {
          earthMesh.rotation.y += planetDeltaY;
          cloudMesh.rotation.y += cloudDeltaY;
          orbitRing.rotation.z += planetDeltaY * 0.28;
          renderNow();
        }
      } else {
        renderNow();
      }

      if (isSoftwareGl) {
        softwareTimer = window.setTimeout(() => {
          if (!disposed) {
            rafId = requestAnimationFrame(stepAnimation);
          }
        }, 70);
      } else {
        rafId = requestAnimationFrame(stepAnimation);
      }
    };

    rafId = requestAnimationFrame(stepAnimation);

    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (softwareTimer) clearTimeout(softwareTimer);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      if (renderer) {
        renderer.domElement.removeEventListener("pointerdown", handlePointerDown);
        renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
        renderer.domElement.removeEventListener("webglcontextrestored", onContextRestored);
      }
      for (const g of geometries) g.dispose();
      for (const m of materials) m.dispose();
      for (const t of textures) t.dispose();
      if (renderer) renderer.dispose();
      if (container) container.innerHTML = "";
    };
  }, []);

  if (webglUnavailable) {
    return (
      <div
        data-testid="three-earth-fallback"
        className={`relative w-full h-full flex items-center justify-center overflow-hidden ${className}`}
      >
        <img
          src={fallbackImageUrl}
          alt="O‘quv platformasi global bilim sayyorasi"
          className="w-[92%] h-[92%] object-cover rounded-full shadow-[0_0_90px_-18px_rgba(56,189,248,0.45)]"
        />
      </div>
    );
  }

  return (
    <div
      ref={hostRef}
      data-testid="three-earth-hero"
      data-motion-state={reducedMotion ? "reduced" : "active"}
      className={`w-full h-full cursor-grab active:cursor-grabbing ${className}`}
    />
  );
}
