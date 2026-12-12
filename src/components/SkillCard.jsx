import React, { useState } from "react";

export default function SkillCard({ skill }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 14, ry: x * 14 });
  };

  return (
    <div className="tilt-3d-wrapper">
      <div
        onMouseMove={onMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
        className="tilt-3d-card zaxro-card p-5 flex items-center gap-4 group cursor-default"
      >
        <div className="relative w-13 h-13 w-12 h-12 rounded-2xl zaxro-gradient-bg flex items-center justify-center text-white font-display font-extrabold text-xs tracking-wider shrink-0 shadow-md group-hover:scale-110 transition-transform">
          <img
            src="/icons/skill-badge.svg"
            alt=""
            className="w-full h-full object-cover rounded-2xl opacity-35 absolute inset-0"
          />
          <span className="relative z-10">{skill.code}</span>
        </div>

        <div className="min-w-0">
          <h4 className="font-display font-bold text-base text-[#25213A] group-hover:text-[#6D28D9] transition truncate">
            {skill.name}
          </h4>
          <span className="inline-block mt-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#EDE9FE] text-[#6D28D9]">
            {skill.category}
          </span>
        </div>
      </div>
    </div>
  );
}
