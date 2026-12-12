import React from "react";
import { GraduationCap, Layers, Rocket, Heart } from "lucide-react";

const TIMELINE = [
  {
    year: "2025-yil Noyabr",
    title: "META IT SCHOOL — Frontend Dasturlash",
    desc: "2025-yil noyabr oyidan beri META IT SCHOOL'da frontend dasturlashni o‘rganaman va zamonaviy veb-texnologiyalarni amaliyotda qo‘llayman.",
    icon: GraduationCap,
  },
  {
    year: "100+ Loyihalar",
    title: "Amaliy Tajriba va Kreativ Saytlar",
    desc: "Shu vaqt davomida 100 dan ortiq loyihalar yaratdim — onlayn do‘konlar, interaktiv sahifalar, o‘yinlar va kreativ veb-tajribalar.",
    icon: Layers,
  },
  {
    year: "Doimiy Rivojlanish",
    title: "Yangi Texnologiyalar va 3D Web",
    desc: "Men doim yangi texnologiyalarni o‘rganishga va o‘z ustimda ishlashga harakat qilaman.",
    icon: Rocket,
  },
  {
    year: "Kelajak Maqsadi",
    title: "META IT SCHOOL'da Ustoz Bo‘lish",
    desc: "Kelajakdagi maqsadim META IT SCHOOL'da ustoz bo‘lish, o‘rgangan bilimlarimni yangi o‘quvchilarga ulashish.",
    icon: Heart,
  },
];

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      <div className="zaxro-card p-7 sm:p-10 zaxro-soft-gradient">
        <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-white text-[#6D28D9] uppercase tracking-wider">
          About Me
        </span>
        <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold text-[#25213A]">
          Zaxro Ziyoyiddinova haqida
        </h1>
        <p className="mt-5 text-base sm:text-lg text-[#25213A]/85 leading-relaxed max-w-4xl">
          Men Zaxro Ziyoyiddinova, 16 yoshdaman. 2025-yil noyabr oyidan beri META IT SCHOOL&apos;da
          frontend dasturlashni o‘rganaman. Shu vaqt davomida 100 dan ortiq loyihalar yaratdim.
          Men doim yangi texnologiyalarni o‘rganishga va o‘z ustimda ishlashga harakat qilaman.
          Kelajakdagi maqsadim META IT SCHOOL&apos;da ustoz bo‘lish.
        </p>
      </div>

      {/* Animated Timeline & 3D Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {TIMELINE.map((item, index) => {
          const IconComp = item.icon;
          return (
            <div
              key={item.title}
              className="zaxro-card p-6 sm:p-7 hover:-translate-y-1.5 transition-transform duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-[#EDE9FE] text-[#6D28D9]">
                  0{index + 1} • {item.year}
                </span>
                <div className="w-11 h-11 rounded-2xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center">
                  <IconComp className="w-5 h-5" />
                </div>
              </div>
              <h2 className="font-display font-bold text-xl text-[#25213A]">{item.title}</h2>
              <p className="mt-2 text-sm sm:text-base text-[#25213A]/75 leading-relaxed">
                {item.desc}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
