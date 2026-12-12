import React, { useState } from "react";
import { skillCategories } from "../data/skills";
import SkillCard from "../components/SkillCard";

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filterOptions = ["All", ...skillCategories.map((c) => c.category)];

  const visibleGroups =
    selectedCategory === "All"
      ? skillCategories
      : skillCategories.filter((g) => g.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-[#EDE9FE] text-[#6D28D9] uppercase tracking-wider">
            My Skills
          </span>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold text-[#25213A]">
            Texnologiyalarim
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#25213A]/75 max-w-2xl">
            Frontend, Frameworks, UI Libraries, Animation and Libraries hamda Tools yo‘nalishlaridagi texnologiyalar.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {filterOptions.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  active
                    ? "zaxro-btn-primary"
                    : "bg-white text-[#25213A] border border-[#A855F7]/25 hover:bg-[#EDE9FE]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-12">
        {visibleGroups.map((group) => (
          <section key={group.category} className="space-y-5">
            <div className="border-b border-[#EDE9FE] pb-3">
              <h2 className="font-display text-2xl font-extrabold text-[#25213A]">
                {group.category}
              </h2>
              <p className="text-sm text-[#25213A]/70 mt-0.5">{group.subtitle}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {group.items.map((skill) => (
                <SkillCard key={skill.name} skill={skill} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
