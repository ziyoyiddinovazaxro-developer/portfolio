import React, { useState } from "react";
import { ExternalLink, Layers } from "lucide-react";

export default function ProjectCard({ project }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 12, ry: x * 12 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div className="tilt-3d-wrapper h-full">
      <article
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
        className="tilt-3d-card zaxro-card h-full flex flex-col overflow-hidden group"
      >
        <div className="relative h-48 overflow-hidden bg-[#F8FAFC] border-b border-[#EDE9FE]">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
          />
          <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-white/90 text-[#6D28D9] shadow-sm">
            <Layers className="w-3 h-3" />
            {project.category}
          </span>
        </div>

        <div className="p-5 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="font-display font-bold text-lg text-[#25213A] group-hover:text-[#6D28D9] transition-colors">
              {project.title}
            </h3>
            <p className="mt-2 text-sm text-[#25213A]/75 leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="mt-5 pt-3 border-t border-[#F8FAFC] flex items-center justify-between">
            <span className="text-xs font-semibold text-[#0284C7]">{project.group}</span>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold zaxro-btn-primary"
            >
              View Project
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}
