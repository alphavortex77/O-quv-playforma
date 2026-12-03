import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

interface ThreeCosmicSceneProps {
  primaryColor?: string;
  secondaryColor?: string;
  accentColor?: string;
  quietMode?: boolean;
  interactive?: boolean;
}

export function ThreeCosmicScene({
  primaryColor = "#0ea5e9",
  secondaryColor = "#7c3aed",
  accentColor = "#f6c961",
  quietMode = false,
  interactive = false,
}: ThreeCosmicSceneProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    let envTarget: THREE.WebGLRenderTarget | null = null;
    let frameTimer = 0;
    let disposed = false;

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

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

    const width = Math.max(320, container.clientWidth || window.innerWidth);
    const height = Math.max(240, container.clientHeight || window.innerHeight);

    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = false;
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x040712, 0.032);

    camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 120);
    camera.position.set(0, 1.4, 9.4);
    camera.lookAt(0, 0, 0);

    // Environment & Lighting
    try {
      const pmrem = new THREE.PMREMGenerator(renderer);
      const room = new RoomEnvironment();
      envTarget = pmrem.fromScene(room, 0.04);
      scene.environment = envTarget.texture;
      room.dispose();
      pmrem.dispose();
    } catch {
      // proceed safely with analytical lights
    }

    const hemi = new THREE.HemisphereLight(0x93c5fd, 0x090d1f, 0.75);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.2);
    keyLight.position.set(6, 8, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(new THREE.Color(primaryColor), 1.6);
    rimLight.position.set(-7, -3, -4);
    scene.add(rimLight);

    // Multi-part Celestial Astrolabe Assembly
    const astrolabeGroup = new THREE.Group();
    astrolabeGroup.position.set(0, 0.15, 0);
    scene.add(astrolabeGroup);

    const coreMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(primaryColor),
      emissive: new THREE.Color(secondaryColor),
      emissiveIntensity: 0.42,
      metalness: 0.72,
      roughness: 0.22,
    });
    const goldRingMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(accentColor),
      metalness: 0.88,
      roughness: 0.2,
    });
    const cyanRingMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(primaryColor),
      emissive: new THREE.Color(primaryColor),
      emissiveIntensity: 0.35,
      metalness: 0.8,
      roughness: 0.26,
    });
    const haloMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(secondaryColor),
      transparent: true,
      opacity: 0.55,
    });
    materials.push(coreMat, goldRingMat, cyanRingMat, haloMat);

    // Core faceted celestial globe + inner sphere
    const coreGeo = new THREE.OctahedronGeometry(1.15, 2);
    const innerGeo = new THREE.SphereGeometry(0.68, 24, 24);
    const outerRingGeo = new THREE.TorusGeometry(2.65, 0.06, 16, 72);
    const midRingGeo = new THREE.TorusGeometry(2.15, 0.05, 16, 64);
    const innerRingGeo = new THREE.TorusGeometry(1.65, 0.04, 14, 56);
    const nodeGeo = new THREE.SphereGeometry(0.11, 14, 14);
    geometries.push(coreGeo, innerGeo, outerRingGeo, midRingGeo, innerRingGeo, nodeGeo);

    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    const innerMesh = new THREE.Mesh(innerGeo, goldRingMat);
    astrolabeGroup.add(coreMesh, innerMesh);

    const outerRing = new THREE.Mesh(outerRingGeo, goldRingMat);
    outerRing.rotation.x = Math.PI * 0.36;
    outerRing.rotation.y = Math.PI * 0.12;

    const midRing = new THREE.Mesh(midRingGeo, cyanRingMat);
    midRing.rotation.x = -Math.PI * 0.28;
    midRing.rotation.z = Math.PI * 0.22;

    const innerRing = new THREE.Mesh(innerRingGeo, haloMat);
    innerRing.rotation.y = Math.PI * 0.45;
    astrolabeGroup.add(outerRing, midRing, innerRing);

    // Orbital telemetry nodes
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const node = new THREE.Mesh(nodeGeo, i % 2 === 0 ? goldRingMat : cyanRingMat);
      node.position.set(Math.cos(angle) * 2.65, Math.sin(angle) * 2.65, 0);
      outerRing.add(node);
    }

    // Starfield Particle Cloud
    const starCount = isSoftwareGl ? 360 : 900;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const radius = 10 + Math.random() * 18;
      starPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      starPositions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xe2e8f0,
      size: 0.085,
      transparent: true,
      opacity: 0.85,
    });
    geometries.push(starGeo);
    materials.push(starMat);

    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    let dragActive = false;
    let lastX = 0;
    let lastY = 0;
    let yawOffset = 0;
    let pitchOffset = 0;

    const renderFrame = (tick: number) => {
      if (disposed || !renderer || !scene || !camera) return;
      const t = tick * 0.014;
      astrolabeGroup.rotation.y = t + yawOffset;
      astrolabeGroup.rotation.x = Math.sin(t * 0.5) * 0.14 + pitchOffset;
      outerRing.rotation.z = t * 0.45;
      midRing.rotation.y = -t * 0.65;
      innerRing.rotation.x = t * 0.85;
      starField.rotation.y = t * 0.08;
      renderer.render(scene, camera);
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (!interactive) return;
      dragActive = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const handlePointerMove = (e: PointerEvent) => {
      if (!interactive || !dragActive) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      yawOffset += dx * 0.008;
      pitchOffset = Math.max(-0.7, Math.min(0.7, pitchOffset + dy * 0.008));
      renderFrame(0);
    };
    const handlePointerUp = () => {
      dragActive = false;
    };

    if (interactive) {
      renderer.domElement.addEventListener("pointerdown", handlePointerDown);
      window.addEventListener("pointermove", handlePointerMove);
      window.addEventListener("pointerup", handlePointerUp);
    }

    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const w = Math.max(320, container.clientWidth);
      const h = Math.max(240, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      renderFrame(0);
    };
    window.addEventListener("resize", handleResize);

    // Render initial stabilized frame cleanly
    renderFrame(12);

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    let tick = 12;
    const stepLoop = () => {
      if (disposed) return;
      tick += 1;
      renderFrame(tick);
      const delayMs = isSoftwareGl ? 120 : 34;
      frameTimer = window.setTimeout(() => {
        if (!disposed) stepLoop();
      }, delayMs);
    };

    if (!quietMode && !reducedMotion && (!isSoftwareGl || interactive)) {
      frameTimer = window.setTimeout(stepLoop, isSoftwareGl ? 120 : 34);
    }

    return () => {
      disposed = true;
      if (frameTimer) window.clearTimeout(frameTimer);
      window.removeEventListener("resize", handleResize);
      if (interactive && renderer) {
        renderer.domElement.removeEventListener("pointerdown", handlePointerDown);
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerup", handlePointerUp);
      }
      for (const g of geometries) g.dispose();
      for (const m of materials) m.dispose();
      if (envTarget) envTarget.dispose();
      if (renderer) renderer.dispose();
      if (container) container.innerHTML = "";
    };
  }, [primaryColor, secondaryColor, accentColor, quietMode, interactive]);

  if (webglUnavailable) {
    return (
      <div
        className="w-full h-full"
        style={{
          background: `radial-gradient(circle at 50% 42%, ${primaryColor}35, ${secondaryColor}22 45%, #040712 100%)`,
        }}
      />
    );
  }

  return (
    <div
      ref={hostRef}
      data-testid="three-cosmic-scene"
      className={`w-full h-full ${interactive ? "cursor-grab active:cursor-grabbing" : ""}`}
    />
  );
}
