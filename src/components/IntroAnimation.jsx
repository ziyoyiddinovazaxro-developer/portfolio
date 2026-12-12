import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const LETTERS = ["Z", "A", "X", "R", "O"];

export default function IntroAnimation({ onComplete }) {
  const mountRef = useRef(null);
  const [step, setStep] = useState(1);
  const [exiting, setExiting] = useState(false);

  const finishIntro = () => {
    setExiting(true);
    setTimeout(() => {
      if (onComplete) onComplete();
    }, 650);
  };

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(2), 260),
      setTimeout(() => setStep(3), 620),
      setTimeout(() => setStep(4), 1020),
      setTimeout(() => setStep(5), 1420),
      setTimeout(() => setStep(6), 1920),
      setTimeout(() => setStep(7), 2200),
      setTimeout(() => setStep(8), 2850),
      setTimeout(() => setStep(9), 3350),
      setTimeout(() => finishIntro(), 4550),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.z = 8.5;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      container.appendChild(renderer.domElement);
    } catch {
      return undefined;
    }

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.3);
    scene.add(ambientLight);

    const purpleLight = new THREE.PointLight(0xa855f7, 2.5, 25);
    purpleLight.position.set(-4, 3, 5);
    scene.add(purpleLight);

    const skyLight = new THREE.PointLight(0x38bdf8, 2.5, 25);
    skyLight.position.set(4, -3, 5);
    scene.add(skyLight);

    // Central growing glowing sphere
    const coreGeo = new THREE.SphereGeometry(0.32, 32, 32);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      emissive: 0x6d28d9,
      emissiveIntensity: 0.45,
      roughness: 0.2,
      metalness: 0.2,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    scene.add(coreMesh);

    // Orbiting 3D spheres around center & around ZAXRO
    const orbitGroup = new THREE.Group();
    scene.add(orbitGroup);

    const paletteHex = [0xa855f7, 0x38bdf8, 0x6d28d9, 0x0284c7, 0xffffff];
    const orbitItems = [];
    const sphereCount = 26;

    for (let i = 0; i < sphereCount; i++) {
      const radius = 0.09 + (i % 4) * 0.045;
      const geo = new THREE.SphereGeometry(radius, 20, 20);
      const mat = new THREE.MeshStandardMaterial({
        color: paletteHex[i % paletteHex.length],
        roughness: 0.25,
        metalness: 0.15,
      });
      const mesh = new THREE.Mesh(geo, mat);
      const angle = (i / sphereCount) * Math.PI * 2;
      const orbitRadius = 2.1 + (i % 3) * 0.55;
      mesh.position.set(
        Math.cos(angle) * orbitRadius,
        Math.sin(angle) * orbitRadius * 0.72,
        ((i % 5) - 2) * 0.45
      );
      orbitGroup.add(mesh);
      orbitItems.push({
        mesh,
        baseAngle: angle,
        orbitRadius,
        speed: 0.65 + (i % 4) * 0.18,
      });
    }

    let rafId;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      const targetCoreScale = t > 0.55 ? Math.min(2.35, 0.35 + (t - 0.55) * 1.45) : 0.22;
      coreMesh.scale.lerp(new THREE.Vector3(targetCoreScale, targetCoreScale, targetCoreScale), 0.08);
      coreMesh.rotation.y = t * 0.8;

      orbitGroup.rotation.z = t * 0.42;
      orbitGroup.rotation.y = Math.sin(t * 0.45) * 0.28;

      orbitItems.forEach((item, idx) => {
        const currentAngle = item.baseAngle + t * item.speed * 0.45;
        item.mesh.position.x = Math.cos(currentAngle) * item.orbitRadius;
        item.mesh.position.y = Math.sin(currentAngle) * item.orbitRadius * 0.72;
        item.mesh.rotation.x += 0.02 + idx * 0.001;
        item.mesh.rotation.y += 0.025;
      });

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      className={`zaxro-intro-layer flex flex-col items-center justify-center overflow-hidden transition-all duration-700 ${
        exiting ? "opacity-0 scale-105 pointer-events-none" : "opacity-100 scale-100"
      }`}
      style={{
        background: "linear-gradient(135deg, #FFFFFF 0%, #EDE9FE 52%, #E0F2FE 100%)",
      }}
    >
      {/* Three.js 3D WebGL Layer */}
      <div ref={mountRef} className="absolute inset-0 pointer-events-none" />

      {/* Decorative 3D orbiting rings around ZAXRO */}
      <div
        className={`relative z-10 flex flex-col items-center justify-center px-6 text-center transition-opacity duration-500 ${
          step >= 2 ? "opacity-100" : "opacity-0"
        }`}
      >
        <div
          className={`relative flex items-center justify-center px-10 py-7 rounded-full transition-all duration-700 ${
            step >= 8 ? "ring-2 ring-[#A855F7]/40 shadow-zaxro-glow bg-white/65 backdrop-blur-md" : ""
          }`}
        >
          <div className="flex items-center gap-2 sm:gap-4">
            {LETTERS.map((char, idx) => {
              const visible = step >= 6;
              return (
                <span
                  key={char + idx}
                  style={{
                    transitionDelay: `${idx * 110}ms`,
                  }}
                  className={`font-display text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight zaxro-gradient-text inline-block transition-all duration-500 ${
                    visible
                      ? "opacity-100 translate-y-0 scale-100"
                      : "opacity-0 translate-y-6 scale-75"
                  }`}
                >
                  {char}
                </span>
              );
            })}
          </div>
        </div>

        <p
          className={`mt-5 font-display text-sm sm:text-lg md:text-xl font-bold tracking-[0.28em] uppercase text-[#25213A] transition-all duration-700 ${
            step >= 9 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          FRONTEND DEVELOPER
        </p>
      </div>

      {/* Skip Intro Button */}
      <button
        type="button"
        onClick={finishIntro}
        className="fixed top-6 right-6 z-20 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-[#25213A] bg-white/85 hover:bg-[#EDE9FE] border border-[#A855F7]/30 shadow-sm backdrop-blur-md transition cursor-pointer"
      >
        Skip Intro →
      </button>
    </div>
  );
}
