import React, { useEffect, useRef } from "react";

const COLORS = [
  { fill: "#A855F7", highlight: "#EDE9FE", shadow: "rgba(109, 40, 217, 0.25)" },
  { fill: "#38BDF8", highlight: "#E0F2FE", shadow: "rgba(2, 132, 199, 0.25)" },
  { fill: "#FFFFFF", highlight: "#FFFFFF", shadow: "rgba(168, 85, 247, 0.22)" },
];

export default function MouseParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const particles = [];
    let lastSpawn = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const spawnSpheres = (x, y, count = 3) => {
      const now = performance.now();
      if (now - lastSpawn < 18) return;
      lastSpawn = now;

      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.6 + Math.random() * 2.1;
        const palette = COLORS[(particles.length + i) % COLORS.length];
        particles.push({
          x: x + (Math.random() - 0.5) * 14,
          y: y + (Math.random() - 0.5) * 14,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.4,
          curve: (Math.random() - 0.5) * 0.08,
          radius: 4 + Math.random() * 6.5,
          life: 1,
          decay: 0.014 + Math.random() * 0.014,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.14,
          palette,
        });
      }
      if (particles.length > 140) {
        particles.splice(0, particles.length - 140);
      }
    };

    const onMouseMove = (e) => spawnSpheres(e.clientX, e.clientY, 3);
    const onTouchMove = (e) => {
      if (e.touches && e.touches.length > 0) {
        spawnSpheres(e.touches[0].clientX, e.touches[0].clientY, 3);
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    let rafId;
    const render = () => {
      rafId = requestAnimationFrame(render);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        // Curved trajectory & gentle dispersion
        const nextVx = p.vx * Math.cos(p.curve) - p.vy * Math.sin(p.curve);
        const nextVy = p.vx * Math.sin(p.curve) + p.vy * Math.cos(p.curve);
        p.vx = nextVx * 0.985;
        p.vy = nextVy * 0.985 + 0.025;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;
        p.life -= p.decay;

        const currentRadius = Math.max(0.4, p.radius * p.life);
        if (p.life <= 0 || currentRadius <= 0.5) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = Math.min(1, p.life * 0.92);

        const grad = ctx.createRadialGradient(
          -currentRadius * 0.32,
          -currentRadius * 0.32,
          currentRadius * 0.1,
          0,
          0,
          currentRadius
        );
        grad.addColorStop(0, p.palette.highlight);
        grad.addColorStop(0.55, p.palette.fill);
        grad.addColorStop(1, p.palette.shadow);

        ctx.beginPath();
        ctx.arc(0, 0, currentRadius, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        // Subtle rotating orbital tick on larger spheres
        if (currentRadius > 6.2) {
          ctx.beginPath();
          ctx.arc(0, 0, currentRadius * 1.25, 0, Math.PI * 0.65);
          ctx.strokeStyle = "rgba(168, 85, 247, 0.35)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        ctx.restore();
      }
    };
    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, []);

  return (
    <div className="zaxro-mouse-layer" aria-hidden="true">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
