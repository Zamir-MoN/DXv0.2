"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

interface Logo3DProps {
  /** Ref holding normalized scroll progress inside the hero stage (0 -> 1) — avoids React re-renders on scroll */
  scrollProgressRef?: React.MutableRefObject<number>;
  /** Triggers smooth synchronized entrance after AeroShards background intro completes */
  revealed?: boolean;
  className?: string;
  onProgress?: (pct: number) => void;
}

/**
 * Neutral, static soft studio environment map (no colored hover glow or harsh white panels).
 */
function createNeutralStudioEnv(pmrem: THREE.PMREMGenerator): THREE.Texture {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0a0a0c);

  const panel = (color: number, x: number, y: number, z: number, ry = 0, rx = 0) => {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(16, 12),
      new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })
    );
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx, ry, 0);
    envScene.add(mesh);
  };

  panel(0x2c2c32, 0, 8, 2, 0, Math.PI / 2);
  panel(0x242428, -9, 1, 2, Math.PI / 2, 0);
  panel(0x242428, 9, 1, 2, -Math.PI / 2, 0);
  panel(0x3a3a3f, 0, 0, 10, 0, 0);

  const rt = pmrem.fromScene(envScene, 0.04);
  envScene.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      (obj as THREE.Mesh).geometry.dispose();
      ((obj as THREE.Mesh).material as THREE.Material).dispose();
    }
  });
  return rt.texture;
}

/**
 * Optimized centerpiece WebGL scene for the user's DX.glb 3D logo model:
 * - Static neutral studio lighting (NO colored cursor/hover lighting tinting the black borders)
 * - No floor disc or bottom glow pool
 * - Zero React re-renders during scroll (reads scrollProgressRef directly)
 * - Synced smooth entrance triggered only after AeroShards intro finishes
 */
export default function Logo3D({
  scrollProgressRef,
  revealed = false,
  className = "",
  onProgress,
}: Logo3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const revealedRef = useRef(revealed);
  revealedRef.current = revealed;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "default",
      });
    } catch {
      return;
    }

    // Cap pixel ratio at 1.25 for ultra-smooth 60fps alongside WebGPU AeroShards
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;
    renderer.shadowMap.enabled = false;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 100);
    camera.position.set(0, 0.1, 6.2);
    camera.lookAt(0, 0, 0);

    // Static neutral studio IBL & lighting — NO cursor-moving lights, NO purple/blue hover tint
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    const envTex = createNeutralStudioEnv(pmrem);
    scene.environment = envTex;
    scene.environmentIntensity = 0.35;

    const ambient = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambient);

    const keySun = new THREE.DirectionalLight(0xffffff, 1.15);
    keySun.position.set(1.5, 2.2, 5.5);
    scene.add(keySun);

    const fillSoft = new THREE.DirectionalLight(0xeaeaea, 0.4);
    fillSoft.position.set(-2.5, -0.5, 3.5);
    scene.add(fillSoft);

    const pivot = new THREE.Group();
    pivot.position.y = 0.28;
    scene.add(pivot);

    let disposed = false;
    let modelLoaded = false;

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);

    const loadModel = (url: string, isFallback = false) => {
      loader.load(
        url,
        (gltf) => {
          if (disposed) return;
          const root = gltf.scene;

          const box = new THREE.Box3().setFromObject(root);
          const size = new THREE.Vector3();
          const center = new THREE.Vector3();
          box.getSize(size);
          box.getCenter(center);

          root.position.sub(center);

          const wrapper = new THREE.Group();
          wrapper.add(root);

          // DX.glb faces along -X -> rotate -PI/2 around Y so "DX" reads forward left-to-right
          if (size.x < size.z * 0.45) {
            wrapper.rotation.y = -Math.PI / 2;
          }

          const maxDim = Math.max(size.x, size.y, size.z) || 1;
          wrapper.scale.setScalar(1.62 / maxDim);

          wrapper.traverse((obj) => {
            if ((obj as THREE.Mesh).isMesh) {
              const mesh = obj as THREE.Mesh;
              const origMats = Array.isArray(mesh.material)
                ? mesh.material
                : [mesh.material];

              origMats.forEach((m) => {
                const src = m as THREE.MeshStandardMaterial;
                if (src && "isMeshStandardMaterial" in src) {
                  // Strip Tripo's jagged NormalGL seam map; leave src.map & KHR_texture_transform untouched
                  src.normalMap = null;
                  src.roughnessMap = null;
                  src.metalnessMap = null;
                  src.color.setHex(0xffffff);
                  src.metalness = 0.08;
                  src.roughness = 0.52;
                  src.envMapIntensity = 0.25;
                  src.needsUpdate = true;
                }
              });
            }
          });

          pivot.add(wrapper);
          modelLoaded = true;
          onProgress?.(100);
        },
        undefined,
        () => {
          if (!isFallback && !disposed) {
            loadModel("/models/dx-logo-raw.glb", true);
          }
        }
      );
    };

    loadModel("/models/dx-logo.glb");

    // Smooth continuous auto-rotation + manual mouse drag + elastic return to start point
    const wrapAngle = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

    const ctrl = {
      dragging: false,
      returning: false,
      idleTimer: 0,
      lastX: 0,
      lastY: 0,
      autoAngle: 0,
      targetY: 0,
      targetX: 0,
      curY: 0,
      curX: 0,
      autoBlend: 1, // smoothly ramps 0 -> 1 as auto-rotation resumes
    };

    const isInteractiveTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return false;
      return Boolean(target.closest("a, button, input, textarea, select, [role='dialog'], [role='button']"));
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      if ((scrollProgressRef?.current ?? 0) > 0.2 || !inView) return;
      if (isInteractiveTarget(e.target)) return;

      // Capture total visible angle into manual target so drag starts seamlessly with zero jump
      const currentTotalY = ctrl.autoAngle + ctrl.curY;
      ctrl.dragging = true;
      ctrl.returning = false;
      ctrl.idleTimer = 0;
      ctrl.lastX = e.clientX;
      ctrl.lastY = e.clientY;
      ctrl.autoAngle = 0;
      ctrl.targetY = currentTotalY;
      ctrl.curY = currentTotalY;
      ctrl.targetX = ctrl.curX;
      ctrl.autoBlend = 0;
      document.body.style.cursor = "grabbing";
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!ctrl.dragging) return;
      const dx = e.clientX - ctrl.lastX;
      const dy = e.clientY - ctrl.lastY;
      ctrl.lastX = e.clientX;
      ctrl.lastY = e.clientY;

      ctrl.targetY += dx * 0.0085;
      ctrl.targetX = THREE.MathUtils.clamp(ctrl.targetX + dy * 0.0065, -0.78, 0.78);
    };

    const onPointerUp = () => {
      if (!ctrl.dragging) return;
      ctrl.dragging = false;
      ctrl.returning = true;
      ctrl.idleTimer = 0.65; // brief calm pause before gliding back to start point
      // Wrap to shortest angular distance back to 0 (start point)
      ctrl.targetY = wrapAngle(ctrl.targetY);
      ctrl.curY = wrapAngle(ctrl.curY);
      document.body.style.cursor = "";
    };

    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });

    let baseScale = 1.0;
    const applyResponsive = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);

      if (width < 480) {
        baseScale = 0.84;
        camera.position.z = 7.4;
      } else if (width < 768) {
        baseScale = 0.95;
        camera.position.z = 6.5;
      } else if (width < 1180) {
        baseScale = 0.92;
        camera.position.z = 5.9;
      } else {
        baseScale = 1.0;
        camera.position.z = 5.4;
      }
    };
    applyResponsive();

    const ro = new ResizeObserver(applyResponsive);
    ro.observe(container);

    let inView = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    io.observe(container);

    const clock = new THREE.Clock();
    let entrance = 0;
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!inView || document.hidden) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      // Slow, silky entrance once BOTH model is loaded AND background intro completed
      if (modelLoaded && revealedRef.current && entrance < 1) {
        entrance = Math.min(1, entrance + dt * 0.48);
      }
      const easeOut = 1 - Math.pow(1 - entrance, 4);

      const sp = scrollProgressRef?.current ?? 0;
      // Pause WebGL render once the logo has vanished so the showreel zoom gets 100% GPU headroom
      if (sp > 0.32) return;

      const scrollTilt = Math.min(1, sp * 2.1);

      // State machine: dragging -> calm pause -> smooth return to start point (0,0) -> auto-rotate
      if (ctrl.dragging) {
        const follow = 1 - Math.exp(-dt * 12);
        ctrl.curY += (ctrl.targetY - ctrl.curY) * follow;
        ctrl.curX += (ctrl.targetX - ctrl.curX) * follow;
      } else if (ctrl.returning) {
        if (ctrl.idleTimer > 0) {
          ctrl.idleTimer = Math.max(0, ctrl.idleTimer - dt);
          const settle = 1 - Math.exp(-dt * 8);
          ctrl.curY += (ctrl.targetY - ctrl.curY) * settle;
          ctrl.curX += (ctrl.targetX - ctrl.curX) * settle;
        } else {
          // Smooth exponential return to exact front-facing start point (0, 0)
          const back = 1 - Math.exp(-dt * 3.4);
          ctrl.targetY = 0;
          ctrl.targetX = 0;
          ctrl.curY += (0 - ctrl.curY) * back;
          ctrl.curX += (0 - ctrl.curX) * back;

          if (Math.abs(ctrl.curY) < 0.004 && Math.abs(ctrl.curX) < 0.004) {
            ctrl.curY = 0;
            ctrl.curX = 0;
            ctrl.returning = false;
            ctrl.autoAngle = 0;
            ctrl.autoBlend = 0;
          }
        }
      } else {
        // Auto-rotate slowly and smoothly (full 360° calm spin)
        ctrl.autoBlend = Math.min(1, ctrl.autoBlend + dt * 1.1);
        const speed = prefersReduced ? 0 : 0.32 * ctrl.autoBlend * (1 - scrollTilt * 0.7);
        ctrl.autoAngle = wrapAngle(ctrl.autoAngle + dt * speed);
      }

      const idleFloat = prefersReduced ? 0 : Math.sin(t * 0.78) * 0.03 * (1 - scrollTilt * 0.6);
      const idleBreathX = prefersReduced || ctrl.dragging || ctrl.returning ? 0 : Math.sin(t * 0.55) * 0.035;

      pivot.scale.setScalar(baseScale * (0.86 + 0.14 * easeOut));
      pivot.rotation.y = (1 - easeOut) * -0.4 + ctrl.autoAngle + ctrl.curY + scrollTilt * 0.92;
      pivot.rotation.x = (1 - easeOut) * 0.1 + ctrl.curX + idleBreathX - scrollTilt * 0.42;
      pivot.position.y = 0.28 + idleFloat + (1 - easeOut) * -0.24 + scrollTilt * 0.34;

      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      document.body.style.cursor = "";
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onProgress, scrollProgressRef]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full pointer-events-none select-none ${className}`}
      aria-label="Interactive 3D Delta X logo sculpture."
    />
  );
}
