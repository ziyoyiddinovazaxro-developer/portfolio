import React from "react";
import { Target, CheckCircle2, Sparkles } from "lucide-react";

const GOALS = [
  "Kuchli frontend developer bo‘lish.",
  "React va boshqa texnologiyalarni chuqur o‘rganish.",
  "Professional loyihalar yaratish.",
  "O‘quvchilarga bilim berish.",
  "Katta IT loyihalarda ishlash.",
];

export default function Future() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="zaxro-card p-8 sm:p-12 zaxro-soft-gradient relative overflow-hidden">
        <div className="hidden sm:flex items-center justify-center w-20 h-20 rounded-3xl zaxro-gradient-bg text-white shadow-zaxro-glow absolute top-8 right-8 animate-float-slow">
          <Target className="w-9 h-9" />
        </div>

        <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-white text-[#6D28D9] uppercase tracking-wider">
          My Future
        </span>
        <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold text-[#25213A]">
          Kelajakdagi Maqsadlarim
        </h1>
        <p className="mt-5 font-display text-xl sm:text-3xl font-extrabold zaxro-gradient-text">
          META IT SCHOOL&apos;DA USTOZ BO‘LISH!
        </p>
        <p className="mt-3 text-sm sm:text-base text-[#25213A]/80 max-w-3xl leading-relaxed">
          O‘rgangan bilimlarimni, amaliy tajribamni va dasturlashga bo‘lgan muhabbatimni yangi
          avlod o‘quvchilariga yetkazish hamda yirik loyihalarda yetuk mutaxassis sifatida ishlash.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {GOALS.map((goal, idx) => (
          <div
            key={goal}
            className="zaxro-card p-6 flex items-start gap-3.5 hover:-translate-y-1 transition-transform"
          >
            <div className="w-9 h-9 rounded-xl bg-[#EDE9FE] text-[#6D28D9] flex items-center justify-center shrink-0 mt-0.5">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#0284C7]">MAQSAD #0{idx + 1}</span>
              <p className="mt-1 font-display font-bold text-base text-[#25213A]">{goal}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="zaxro-card p-6 bg-[#EDE9FE]/40 flex items-center gap-3">
        <Sparkles className="w-5 h-5 text-[#6D28D9] shrink-0" />
        <p className="text-sm font-medium text-[#25213A]">
          Har bir yangi loyiha va har bir yangi kun — maqsad sari yana bir qadam.
        </p>
      </div>
    </div>
  );
}
