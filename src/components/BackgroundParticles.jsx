import React, { useEffect, useState } from "react";

const STARS = [
  { top: "8%", left: "12%", size: 6, color: "#A855F7", delay: "0s" },
  { top: "16%", left: "78%", size: 8, color: "#38BDF8", delay: "1.1s" },
  { top: "28%", left: "34%", size: 5, color: "#6D28D9", delay: "2.2s" },
  { top: "44%", left: "88%", size: 7, color: "#A855F7", delay: "0.7s" },
  { top: "58%", left: "18%", size: 6, color: "#0284C7", delay: "1.8s" },
  { top: "72%", left: "66%", size: 8, color: "#38BDF8", delay: "2.6s" },
  { top: "84%", left: "42%", size: 6, color: "#A855F7", delay: "1.4s" },
];

export default function BackgroundParticles() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY || 0);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="zaxro-bg-layer" aria-hidden="true">
      {/* Soft Purple & Sky Blue Gradient Orbs */}
      <div
        className="ambient-orb"
        style={{
          width: "380px",
          height: "380px",
          top: "-90px",
          left: "-80px",
          background: "radial-gradient(circle, #EDE9FE 0%, rgba(168,85,247,0.18) 70%, transparent 100%)",
          transform: `translateY(${scrollY * 0.08}px)`,
        }}
      />
      <div
        className="ambient-orb"
        style={{
          width: "420px",
          height: "420px",
          top: "26%",
          right: "-110px",
          background: "radial-gradient(circle, #E0F2FE 0%, rgba(56,189,248,0.20) 70%, transparent 100%)",
          transform: `translateY(${-scrollY * 0.06}px)`,
        }}
      />
      <div
        className="ambient-orb"
        style={{
          width: "360px",
          height: "360px",
          bottom: "6%",
          left: "14%",
          background: "radial-gradient(circle, #EDE9FE 0%, rgba(109,40,217,0.14) 70%, transparent 100%)",
          transform: `translateY(${scrollY * 0.05}px)`,
        }}
      />

      {/* Slowly Rotating 3D Geometric Shapes */}
      <div
        className="hidden sm:block absolute top-28 right-[14%] w-16 h-16 rounded-2xl border-2 border-[#A855F7]/25 animate-spin-3d"
        style={{ transform: `translateY(${scrollY * 0.12}px)` }}
      />
      <div
        className="hidden md:block absolute top-[54%] left-[7%] w-12 h-12 rounded-full border-2 border-[#38BDF8]/30 animate-float-slow"
      />
      <div
        className="hidden lg:block absolute bottom-28 right-[10%] w-14 h-14 rotate-45 border-2 border-[#6D28D9]/20 animate-float-reverse"
      />

      {/* Star-like Dots */}
      {STARS.map((star, idx) => (
        <span
          key={idx}
          className="ambient-star"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            backgroundColor: star.color,
            animationDelay: star.delay,
          }}
        />
      ))}
    </div>
  );
}
