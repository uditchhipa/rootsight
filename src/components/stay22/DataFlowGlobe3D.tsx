"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export interface GlobeDestination {
  label: string;
  country: string;
  lat: number;
  lng: number;
  severity: "critical" | "warning" | "safe";
  dataType: string;
}

interface DataFlowGlobe3DProps {
  destinations: GlobeDestination[];
  scanning?: boolean;
}

interface ProjectedPin {
  id: string;
  x: number;
  y: number;
  visible: boolean;
  label: string;
  sub: string;
  severity: "origin" | "critical" | "warning" | "safe";
}

// Origin: India (Device / App under inspection)
const ORIGIN = { lat: 24.5, lng: 78.5, label: "DEVICE", sub: "INDIA" };

const SEVERITY_HEX: Record<GlobeDestination["severity"], number> = {
  critical: 0xff4d4f,
  warning: 0xffb200,
  safe: 0x10b981,
};

// Accurate simplified continental polygons (lng, lat) for crisp procedural Earth dot-map
const CONTINENT_POLYGONS: Array<Array<[number, number]>> = [
  // North America
  [[-168, 66], [-152, 70], [-134, 69], [-120, 68], [-95, 68], [-82, 62], [-64, 60], [-56, 52], [-66, 44], [-75, 36], [-81, 25], [-88, 30], [-97, 26], [-95, 19], [-87, 15], [-82, 9], [-85, 11], [-94, 15], [-105, 20], [-112, 31], [-122, 37], [-125, 48], [-136, 57], [-152, 60], [-164, 56]],
  // Greenland
  [[-52, 60], [-42, 60], [-22, 70], [-18, 80], [-42, 83], [-60, 78], [-55, 68]],
  // South America
  [[-80, 10], [-72, 11], [-62, 10], [-50, 1], [-35, -6], [-38, -16], [-42, -23], [-53, -34], [-64, -41], [-67, -54], [-74, -52], [-73, -38], [-71, -18], [-81, -5]],
  // Europe
  [[-9, 37], [-9, 43], [-2, 43], [-4, 48], [2, 51], [8, 54], [10, 58], [5, 61], [15, 68], [28, 70], [42, 67], [58, 68], [58, 52], [44, 46], [30, 46], [28, 41], [22, 37], [15, 38], [12, 44], [5, 43], [0, 39], [-5, 36]],
  // UK & Ireland
  [[-10, 52], [-6, 58], [1, 58], [2, 51], [-5, 50]],
  // Africa
  [[-17, 15], [-13, 28], [-6, 36], [10, 37], [25, 32], [33, 31], [38, 22], [43, 12], [51, 12], [41, -2], [40, -15], [35, -26], [28, -33], [18, -34], [14, -22], [11, -6], [9, 4], [2, 6], [-8, 5], [-16, 11]],
  // Madagascar
  [[44, -25], [47, -25], [50, -13], [47, -14], [44, -20]],
  // Arabia & Middle East
  [[34, 31], [40, 37], [48, 30], [56, 26], [60, 22], [52, 16], [44, 13], [39, 21]],
  // Asia (Russia, Central Asia, India, China, SE Asia)
  [[42, 42], [52, 46], [58, 52], [60, 68], [85, 73], [112, 74], [142, 72], [174, 66], [164, 58], [142, 54], [135, 44], [128, 40], [126, 35], [122, 31], [118, 24], [109, 20], [108, 12], [103, 1], [98, 8], [95, 16], [89, 22], [80, 14], [77, 8], [73, 18], [68, 23], [62, 25], [56, 27], [49, 30], [44, 38]],
  // Japan
  [[130, 31], [136, 34], [141, 38], [145, 44], [141, 44], [136, 37], [130, 33]],
  // Indonesia / Philippines
  [[96, 5], [105, -6], [118, -8], [126, -7], [118, 2], [106, 0]],
  [[120, 18], [126, 12], [124, 6], [119, 12]],
  // Australia
  [[114, -22], [124, -15], [136, -12], [143, -11], [150, -21], [153, -28], [148, -38], [138, -36], [128, -32], [115, -34], [113, -26]],
  // New Zealand
  [[167, -46], [172, -41], [178, -37], [174, -35], [171, -43]],
];

function pointInPolygon(lng: number, lat: number, poly: Array<[number, number]>): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    const intersect =
      yi > lat !== yj > lat &&
      lng < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function isLand(lat: number, lng: number): boolean {
  for (let i = 0; i < CONTINENT_POLYGONS.length; i++) {
    if (pointInPolygon(lng, lat, CONTINENT_POLYGONS[i])) return true;
  }
  return false;
}

function latLngToVec3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

// Compute ideal globe Y rotation so target longitude faces the camera (+Z)
function targetRotationYForLng(lng: number): number {
  const theta = (lng + 180) * (Math.PI / 180);
  return Math.PI / 2 - theta;
}

export function DataFlowGlobe3D({
  destinations,
  scanning = false,
}: DataFlowGlobe3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglError, setWebglError] = useState(false);
  const [pins, setPins] = useState<ProjectedPin[]>([]);

  const destRef = useRef(destinations);
  destRef.current = destinations;

  const scanningRef = useRef(scanning);
  scanningRef.current = scanning;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglError(true);
      return;
    }

    const RADIUS = 1.02;

    const getSize = () => ({
      width: Math.max(240, container.clientWidth || 440),
      height: Math.max(240, container.clientHeight || 400),
    });

    const { width, height } = getSize();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);

    // Auto-fit camera distance so globe NEVER crops horizontally OR vertically
    const updateCameraFit = (w: number, h: number) => {
      const aspect = w / h;
      camera.aspect = aspect;
      const vFovRad = (camera.fov * Math.PI) / 180;
      const hFovRad = 2 * Math.atan(Math.tan(vFovRad / 2) * aspect);
      const minFov = Math.min(vFovRad, hFovRad);
      // Fit sphere + 1.38x outer halo/arcs comfortably with margin
      const dist = (RADIUS * 1.42) / Math.sin(minFov / 2);
      camera.position.set(0, 0.12, Math.max(3.6, dist));
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
    };
    updateCameraFit(width, height);

    const globeGroup = new THREE.Group();
    // Initially orient cleanly toward Eurasia / India
    let currentRotY = targetRotationYForLng(78);
    let currentRotX = 0.34;
    globeGroup.rotation.y = currentRotY;
    globeGroup.rotation.x = currentRotX;
    scene.add(globeGroup);

    // ------------------------------------------------------------------
    // 1. Matte Obsidian Core with Custom Subtle Lighting Shader
    // ------------------------------------------------------------------
    const coreGeo = new THREE.SphereGeometry(RADIUS * 0.992, 64, 64);
    const coreMat = new THREE.ShaderMaterial({
      uniforms: {
        uBaseColor: { value: new THREE.Color(0x131111) },
        uRimColor: { value: new THREE.Color(0xffb200) },
        uHighlight: { value: new THREE.Color(0x2c2420) },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform vec3 uBaseColor;
        uniform vec3 uRimColor;
        uniform vec3 uHighlight;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vec3 lightDir = normalize(vec3(-0.5, 0.7, 0.9));
          float diff = max(dot(vNormal, lightDir), 0.0);
          float fresnel = pow(1.0 - max(dot(vNormal, vViewDir), 0.0), 3.2);
          vec3 col = mix(uBaseColor, uHighlight, diff * 0.45);
          col += uRimColor * fresnel * 0.42;
          gl_FragColor = vec4(col, 0.98);
        }
      `,
      transparent: true,
    });
    globeGroup.add(new THREE.Mesh(coreGeo, coreMat));

    // ------------------------------------------------------------------
    // 2. Outer Atmospheric Fresnel Halo (Back-side additive glow)
    // ------------------------------------------------------------------
    const atmoGeo = new THREE.SphereGeometry(RADIUS * 1.12, 64, 64);
    const atmoMat = new THREE.ShaderMaterial({
      uniforms: {
        uGlowColor: { value: new THREE.Color(0xffb200) },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform vec3 uGlowColor;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          float intensity = pow(0.62 - dot(vNormal, vViewDir), 4.0);
          gl_FragColor = vec4(uGlowColor, max(0.0, intensity) * 0.55);
        }
      `,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
    });
    globeGroup.add(new THREE.Mesh(atmoGeo, atmoMat));

    // ------------------------------------------------------------------
    // 3. Real Continental Earth Dot-Matrix (High-Res Land vs Subtle Ocean)
    // ------------------------------------------------------------------
    const landPositions: number[] = [];
    const landColors: number[] = [];
    const oceanPositions: number[] = [];

    const totalSamples = 9500;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const cream = new THREE.Color(0xf2e4d8);
    const warmGold = new THREE.Color(0xffb200);

    for (let i = 0; i < totalSamples; i++) {
      const y = 1 - (i / (totalSamples - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;

      const lat = Math.asin(y) * (180 / Math.PI);
      const lng = Math.atan2(z, -x) * (180 / Math.PI) - 180;
      const normLng = ((lng + 540) % 360) - 180;

      const vec = latLngToVec3(lat, normLng, RADIUS * 1.004);
      if (isLand(lat, normLng)) {
        landPositions.push(vec.x, vec.y, vec.z);
        // Subtle warm highlight over India / South Asia
        const isIndia = lat > 7 && lat < 36 && normLng > 68 && normLng < 95;
        const c = isIndia ? warmGold : cream;
        landColors.push(c.r, c.g, c.b);
      } else if (i % 7 === 0) {
        oceanPositions.push(vec.x, vec.y, vec.z);
      }
    }

    const landGeo = new THREE.BufferGeometry();
    landGeo.setAttribute("position", new THREE.Float32BufferAttribute(landPositions, 3));
    landGeo.setAttribute("color", new THREE.Float32BufferAttribute(landColors, 3));
    const landMat = new THREE.PointsMaterial({
      size: 0.022,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      sizeAttenuation: true,
    });
    globeGroup.add(new THREE.Points(landGeo, landMat));

    const oceanGeo = new THREE.BufferGeometry();
    oceanGeo.setAttribute("position", new THREE.Float32BufferAttribute(oceanPositions, 3));
    const oceanMat = new THREE.PointsMaterial({
      color: 0xf2e4d8,
      size: 0.009,
      transparent: true,
      opacity: 0.14,
      sizeAttenuation: true,
    });
    globeGroup.add(new THREE.Points(oceanGeo, oceanMat));

    // ------------------------------------------------------------------
    // 4. Minimalist Latitude / Meridian Hairlines + Precessing Orbital Ring
    // ------------------------------------------------------------------
    const gridMat = new THREE.LineBasicMaterial({
      color: 0xffb200,
      transparent: true,
      opacity: 0.09,
    });
    const gridGeos: THREE.BufferGeometry[] = [];
    [-30, 0, 30, 60].forEach((latDeg) => {
      const pts: THREE.Vector3[] = [];
      for (let s = 0; s <= 96; s++) {
        pts.push(latLngToVec3(latDeg, -180 + (s / 96) * 360, RADIUS * 1.003));
      }
      const g = new THREE.BufferGeometry().setFromPoints(pts);
      gridGeos.push(g);
      globeGroup.add(new THREE.Line(g, gridMat));
    });

    const orbitRingGeo = new THREE.RingGeometry(RADIUS * 1.21, RADIUS * 1.216, 128);
    const orbitRingMat = new THREE.MeshBasicMaterial({
      color: 0xffb200,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.16,
    });
    const orbitRing = new THREE.Mesh(orbitRingGeo, orbitRingMat);
    orbitRing.rotation.x = Math.PI / 2.35;
    orbitRing.rotation.y = 0.25;
    scene.add(orbitRing);

    // ------------------------------------------------------------------
    // 5. Dynamic Volumetric Arcs, Comet Trails & Pulsing Tangent Rings
    // ------------------------------------------------------------------
    const originVec = latLngToVec3(ORIGIN.lat, ORIGIN.lng, RADIUS * 1.012);
    const arcsGroup = new THREE.Group();
    globeGroup.add(arcsGroup);

    interface CometPacket {
      curve: THREE.QuadraticBezierCurve3;
      meshes: THREE.Mesh[];
      offset: number;
      speed: number;
    }

    interface PulseRing {
      mesh: THREE.Mesh;
      mat: THREE.MeshBasicMaterial;
      phase: number;
    }

    let comets: CometPacket[] = [];
    let rings: PulseRing[] = [];
    let trackedPoints: Array<{
      id: string;
      localPos: THREE.Vector3;
      label: string;
      sub: string;
      severity: "origin" | "critical" | "warning" | "safe";
    }> = [];

    const dynGeos: THREE.BufferGeometry[] = [];
    const dynMats: THREE.Material[] = [];

    const addSurfaceBeacon = (
      pos: THREE.Vector3,
      colorHex: number,
      phaseOffset: number
    ) => {
      // Glowing beacon dot
      const dotGeo = new THREE.SphereGeometry(0.022, 16, 16);
      const dotMat = new THREE.MeshBasicMaterial({ color: colorHex });
      dynGeos.push(dotGeo);
      dynMats.push(dotMat);
      const dot = new THREE.Mesh(dotGeo, dotMat);
      dot.position.copy(pos);
      arcsGroup.add(dot);

      // Expanding tangent shockwave ring aligned to sphere normal
      const rGeo = new THREE.RingGeometry(0.028, 0.036, 36);
      const rMat = new THREE.MeshBasicMaterial({
        color: colorHex,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.75,
        depthWrite: false,
      });
      dynGeos.push(rGeo);
      dynMats.push(rMat);
      const rMesh = new THREE.Mesh(rGeo, rMat);
      rMesh.position.copy(pos.clone().multiplyScalar(1.005));
      rMesh.lookAt(pos.clone().multiplyScalar(2));
      arcsGroup.add(rMesh);
      rings.push({ mesh: rMesh, mat: rMat, phase: phaseOffset });
    };

    const buildFlows = (items: GlobeDestination[]) => {
      while (arcsGroup.children.length > 0) {
        arcsGroup.remove(arcsGroup.children[0]);
      }
      dynGeos.forEach((g) => g.dispose());
      dynMats.forEach((m) => m.dispose());
      dynGeos.length = 0;
      dynMats.length = 0;
      comets = [];
      rings = [];
      trackedPoints = [
        {
          id: "origin",
          localPos: originVec.clone(),
          label: ORIGIN.label,
          sub: ORIGIN.sub,
          severity: "origin",
        },
      ];

      addSurfaceBeacon(originVec, 0xffb200, 0);

      items.forEach((dest, idx) => {
        const endVec = latLngToVec3(dest.lat, dest.lng, RADIUS * 1.012);
        const colorHex = SEVERITY_HEX[dest.severity];

        const dist = originVec.distanceTo(endVec);
        const midVec = originVec.clone().add(endVec).multiplyScalar(0.5);
        // Ensure even short domestic arcs lift gracefully above the surface
        const lift = RADIUS + Math.max(0.24, Math.min(0.62, 0.18 + dist * 0.34));
        midVec.normalize().multiplyScalar(lift);

        const curve = new THREE.QuadraticBezierCurve3(originVec, midVec, endVec);

        // Crisp glowing core tube
        const coreTubeGeo = new THREE.TubeGeometry(curve, 52, 0.0055, 8, false);
        const coreTubeMat = new THREE.MeshBasicMaterial({
          color: colorHex,
          transparent: true,
          opacity: 0.9,
        });
        dynGeos.push(coreTubeGeo);
        dynMats.push(coreTubeMat);
        arcsGroup.add(new THREE.Mesh(coreTubeGeo, coreTubeMat));

        // Soft outer luminous halo tube
        const auraTubeGeo = new THREE.TubeGeometry(curve, 44, 0.014, 8, false);
        const auraTubeMat = new THREE.MeshBasicMaterial({
          color: colorHex,
          transparent: true,
          opacity: 0.22,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        dynGeos.push(auraTubeGeo);
        dynMats.push(auraTubeMat);
        arcsGroup.add(new THREE.Mesh(auraTubeGeo, auraTubeMat));

        addSurfaceBeacon(endVec, colorHex, (idx + 1) * 0.28);

        // 2 staggered comets per arc, each with 4 trailing orbs
        for (let c = 0; c < 2; c++) {
          const trailMeshes: THREE.Mesh[] = [];
          for (let t = 0; t < 4; t++) {
            const orbGeo = new THREE.SphereGeometry(0.017 - t * 0.003, 10, 10);
            const orbMat = new THREE.MeshBasicMaterial({
              color: t === 0 ? 0xffffff : colorHex,
              transparent: true,
              opacity: 1 - t * 0.22,
            });
            dynGeos.push(orbGeo);
            dynMats.push(orbMat);
            const orb = new THREE.Mesh(orbGeo, orbMat);
            arcsGroup.add(orb);
            trailMeshes.push(orb);
          }

          comets.push({
            curve,
            meshes: trailMeshes,
            offset: (idx * 0.27 + c * 0.5) % 1,
            speed: dest.severity === "critical" ? 0.36 : 0.25,
          });
        }

        trackedPoints.push({
          id: `dest-${idx}`,
          localPos: endVec.clone(),
          label: dest.country.toUpperCase(),
          sub: dest.dataType,
          severity: dest.severity,
        });
      });
    };

    buildFlows(destRef.current);

    // ------------------------------------------------------------------
    // 6. Click-Drag 360° Spin + Smooth Focus Orientation
    // ------------------------------------------------------------------
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let velX = 0;
    let velY = 0;
    let focusRotY: number | null = targetRotationYForLng(74);
    let focusRotX: number | null = 0.35;

    const focusOnDestinations = (items: GlobeDestination[]) => {
      if (!items.length) return;
      const avgLng =
        (ORIGIN.lng + items.reduce((s, d) => s + d.lng, 0)) / (items.length + 1);
      const avgLat =
        (ORIGIN.lat + items.reduce((s, d) => s + d.lat, 0)) / (items.length + 1);
      focusRotY = targetRotationYForLng(avgLng);
      focusRotX = THREE.MathUtils.clamp((avgLat / 90) * 0.85, -0.55, 0.65);
    };
    focusOnDestinations(destRef.current);

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      focusRotY = null;
      focusRotX = null;
      lastX = e.clientX;
      lastY = e.clientY;
      container.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      velY = dx * 0.0075;
      velX = dy * 0.0055;
      currentRotY += velY;
      currentRotX = THREE.MathUtils.clamp(currentRotX + velX, -0.95, 0.95);
    };
    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      if (container.hasPointerCapture(e.pointerId)) {
        container.releasePointerCapture(e.pointerId);
      }
    };

    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerup", onPointerUp);
    container.addEventListener("pointercancel", onPointerUp);

    const ro = new ResizeObserver(() => {
      if (!container) return;
      const sz = getSize();
      updateCameraFit(sz.width, sz.height);
      renderer.setSize(sz.width, sz.height);
    });
    ro.observe(container);

    // ------------------------------------------------------------------
    // 7. Render & 3D-to-2D Floating Label Projection Loop
    // ------------------------------------------------------------------
    let rafId = 0;
    let prevDestKey = JSON.stringify(destRef.current);
    let lastPinUpdate = 0;
    const clock = new THREE.Clock();
    const tmpWorld = new THREE.Vector3();
    const tmpProj = new THREE.Vector3();
    const camDir = new THREE.Vector3();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      const nextKey = JSON.stringify(destRef.current);
      if (nextKey !== prevDestKey) {
        prevDestKey = nextKey;
        buildFlows(destRef.current);
        focusOnDestinations(destRef.current);
      }

      if (!isDragging) {
        if (focusRotY !== null && focusRotX !== null) {
          // Shortest angular delta smoothly glides to target
          let deltaY = ((focusRotY - currentRotY + Math.PI) % (Math.PI * 2)) - Math.PI;
          if (deltaY < -Math.PI) deltaY += Math.PI * 2;
          currentRotY += deltaY * 0.065;
          currentRotX += (focusRotX - currentRotX) * 0.065;
          if (Math.abs(deltaY) < 0.015 && Math.abs(focusRotX - currentRotX) < 0.015) {
            focusRotY = null;
            focusRotX = null;
          }
        } else {
          // Smooth inertia decay + gentle autonomous spin
          velY *= 0.94;
          velX *= 0.92;
          const autoDrift = scanningRef.current ? 0.55 : 0.095;
          currentRotY += velY + dt * autoDrift;
          currentRotX = THREE.MathUtils.clamp(currentRotX + velX, -0.85, 0.85);
        }
      }

      globeGroup.rotation.y = currentRotY;
      globeGroup.rotation.x = currentRotX;
      orbitRing.rotation.z = elapsed * 0.06;

      // Animate expanding shockwave rings
      rings.forEach((r) => {
        const cycle = (elapsed * 0.72 + r.phase) % 1;
        const scale = 1 + cycle * 2.9;
        r.mesh.scale.setScalar(scale);
        r.mat.opacity = (1 - cycle) * 0.8;
      });

      // Animate luminous comet trails along each arc
      comets.forEach((comet) => {
        const headT = (elapsed * comet.speed + comet.offset) % 1;
        comet.meshes.forEach((m, idx) => {
          const t = Math.max(0, headT - idx * 0.022);
          m.position.copy(comet.curve.getPointAt(t));
          m.visible = headT - idx * 0.022 >= 0;
        });
      });

      renderer.render(scene, camera);

      // Update projected 2D HTML pin overlay at ~30fps for zero React jank
      if (elapsed - lastPinUpdate > 0.032) {
        lastPinUpdate = elapsed;
        globeGroup.updateMatrixWorld();
        const sz = getSize();
        const nextPins: ProjectedPin[] = trackedPoints.map((pt) => {
          tmpWorld.copy(pt.localPos).applyMatrix4(globeGroup.matrixWorld);
          camDir.copy(camera.position).sub(tmpWorld).normalize();
          const normal = tmpWorld.clone().normalize();
          const facing = normal.dot(camDir);

          tmpProj.copy(tmpWorld).project(camera);
          const x = (tmpProj.x * 0.5 + 0.5) * sz.width;
          const y = (-tmpProj.y * 0.5 + 0.5) * sz.height;

          return {
            id: pt.id,
            x,
            y,
            visible: facing > 0.12 && x > 14 && x < sz.width - 14 && y > 24 && y < sz.height - 24,
            label: pt.label,
            sub: pt.sub,
            severity: pt.severity,
          };
        });
        setPins(nextPins);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerup", onPointerUp);
      container.removeEventListener("pointercancel", onPointerUp);
      coreGeo.dispose();
      coreMat.dispose();
      atmoGeo.dispose();
      atmoMat.dispose();
      landGeo.dispose();
      landMat.dispose();
      oceanGeo.dispose();
      oceanMat.dispose();
      gridGeos.forEach((g) => g.dispose());
      gridMat.dispose();
      orbitRingGeo.dispose();
      orbitRingMat.dispose();
      dynGeos.forEach((g) => g.dispose());
      dynMats.forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, []);

  if (webglError) {
    return (
      <div className="w-full h-full flex items-center justify-center rounded-2xl bg-[#110f0f] text-[#f2e4d8]/60 text-xs font-mono p-6">
        3D Telemetry Globe requires WebGL.
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-[340px] select-none overflow-hidden">
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Live 3D-Tracked Minimalist Callout Pins */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {pins.map((pin) =>
          pin.visible ? (
            <div
              key={pin.id}
              style={{
                transform: `translate3d(${pin.x}px, ${pin.y}px, 0) translate(-50%, -135%)`,
              }}
              className="absolute top-0 left-0 will-change-transform transition-opacity duration-150"
            >
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#110f0f]/85 backdrop-blur-md border border-white/15 shadow-lg whitespace-nowrap">
                <span
                  className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                    pin.severity === "critical"
                      ? "bg-[#ff4d4f]"
                      : pin.severity === "safe"
                      ? "bg-[#10b981]"
                      : "bg-[#ffb200]"
                  }`}
                />
                <span className="text-[9px] font-mono font-bold tracking-wider text-white">
                  {pin.label}
                </span>
                <span className="text-[9px] font-mono text-white/55">
                  {pin.sub}
                </span>
              </div>
            </div>
          ) : null
        )}
      </div>

      {/* Top Corner Live Badge */}
      <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/10 text-[10px] font-mono text-[#f2e4d8]/90">
        <span className="w-1.5 h-1.5 rounded-full bg-[#ffb200] animate-pulse" />
        <span>LIVE DATA-FLOW GLOBE</span>
      </div>

      {/* Bottom Legend + Drag Hint */}
      <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-[10px] font-mono text-[#f2e4d8]/70">
        <div className="flex items-center gap-2.5 bg-black/55 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
          <span className="inline-flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d4f]" />
            Exfil
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ffb200]" />
            Tracker
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
            Verified
          </span>
        </div>
        <span className="bg-black/55 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
          DRAG TO ORBIT
        </span>
      </div>
    </div>
  );
}
