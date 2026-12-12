import React, { useState } from "react";
import { Gamepad2 } from "lucide-react";
import { gamesData } from "../data/games";

export default function Games() {
  const [activeId, setActiveId] = useState(null);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="max-w-3xl">
        <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-[#E0F2FE] text-[#0284C7] uppercase tracking-wider">
          My Games
        </span>
        <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold text-[#25213A]">
          Men Yaratgan O‘yinlar
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#25213A]/75">
          Interaktiv va qiziqarli veb-o‘yinlarimni yangi oynada ishga tushiring.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        {gamesData.map((game) => {
          const isHovered = activeId === game.id;
          return (
            <article
              key={game.id}
              onMouseEnter={() => setActiveId(game.id)}
              onMouseLeave={() => setActiveId(null)}
              className={`zaxro-card overflow-hidden flex flex-col justify-between transition-transform duration-300 ${
                isHovered ? "-translate-y-2" : ""
              }`}
            >
              <div>
                <div className="relative h-52 overflow-hidden bg-[#F8FAFC] border-b border-[#EDE9FE]">
                  <img
                    src={game.image}
                    alt={game.title}
                    className={`w-full h-full object-cover transition-transform duration-500 ${
                      isHovered ? "scale-110" : "scale-100"
                    }`}
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold bg-white/90 text-[#0284C7] shadow-sm">
                    {game.tag}
                  </span>
                </div>

                <div className="p-6">
                  <h2 className="font-display font-bold text-xl text-[#25213A]">{game.title}</h2>
                  <p className="mt-2 text-sm text-[#25213A]/75 leading-relaxed">
                    {game.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6">
                <a
                  href={game.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm zaxro-btn-primary"
                >
                  <Gamepad2 className="w-4 h-4" />
                  Play Game
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
