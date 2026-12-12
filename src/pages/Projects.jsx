import React, { useState } from "react";
import { mainProjects, additionalProjects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";

const CATEGORIES = [
  "All",
  "E-Commerce",
  "Marketplace",
  "Auto & Brand",
  "Beauty & Care",
  "Real Estate",
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filterList = (list) =>
    activeCategory === "All"
      ? list
      : list.filter((item) => item.category === activeCategory);

  const filteredMain = filterList(mainProjects);
  const filteredAdditional = filterList(additionalProjects);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-[#EDE9FE] text-[#6D28D9] uppercase tracking-wider">
            My Projects
          </span>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold text-[#25213A]">
            Asosiy va Qo‘shimcha Loyihalarim
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#25213A]/75 max-w-2xl">
            100 dan ortiq yaratilgan ishlarim orasidan tanlangan asosiy va qo‘shimcha veb-sayt loyihalari.
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
                activeCategory === cat
                  ? "zaxro-btn-primary"
                  : "bg-white text-[#25213A] border border-[#A855F7]/25 hover:bg-[#EDE9FE]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* BIRINCHI GURUH — ASOSIY LOYIHALARIM */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-[#EDE9FE] pb-3">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#25213A]">
            Birinchi Guruh — Asosiy Loyihalarim
          </h2>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#EDE9FE] text-[#6D28D9]">
            {filteredMain.length} ta loyiha
          </span>
        </div>

        {filteredMain.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredMain.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-[#25213A]/70 py-8 text-center zaxro-card">
            Ushbu kategoriyada asosiy loyiha topilmadi.
          </p>
        )}
      </section>

      {/* IKKINCHI GURUH — QO‘SHIMCHA LOYIHALARIM */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-[#E0F2FE] pb-3">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#25213A]">
            Ikkinchi Guruh — Qo‘shimcha Loyihalarim
          </h2>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#E0F2FE] text-[#0284C7]">
            {filteredAdditional.length} ta loyiha
          </span>
        </div>

        {filteredAdditional.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredAdditional.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-[#25213A]/70 py-8 text-center zaxro-card">
            Ushbu kategoriyada qo‘shimcha loyiha topilmadi.
          </p>
        )}
      </section>
    </div>
  );
}
