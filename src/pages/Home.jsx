import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowDown,
  BookOpen,
  Gamepad2,
  Award,
  Sparkles,
  GraduationCap,
  Code2,
} from "lucide-react";
import { mainProjects } from "../data/projects";

export default function Home() {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [projectsCount, setProjectsCount] = useState(0);
  const [ageCount, setAgeCount] = useState(0);
  const [yearCount, setYearCount] = useState(2020);
  const statsRef = useRef(null);
  const statsAnimated = useRef(false);

  const handleHeroMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: x * 26, y: y * 26 });
  };

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !statsAnimated.current) {
            statsAnimated.current = true;
            let p = 0;
            const pTimer = setInterval(() => {
              p += 4;
              if (p >= 100) {
                setProjectsCount(100);
                clearInterval(pTimer);
              } else {
                setProjectsCount(p);
              }
            }, 22);

            let a = 0;
            const aTimer = setInterval(() => {
              a += 1;
              if (a >= 16) {
                setAgeCount(16);
                clearInterval(aTimer);
              } else {
                setAgeCount(a);
              }
            }, 65);

            let yr = 2020;
            const yTimer = setInterval(() => {
              yr += 1;
              if (yr >= 2025) {
                setYearCount(2025);
                clearInterval(yTimer);
              } else {
                setYearCount(yr);
              }
            }, 130);
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="space-y-24 pb-10">
      {/* HERO SECTION */}
      <section
        onMouseMove={handleHeroMouseMove}
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 pb-12"
      >
        <div
          className="rounded-[36px] p-7 sm:p-12 lg:p-14 relative overflow-hidden border border-[#A855F7]/20 shadow-zaxro-card"
          style={{
            background: "linear-gradient(135deg, #FFFFFF 0%, #EDE9FE 52%, #E0F2FE 100%)",
          }}
        >
          {/* Floating 3D Decorative Elements with Mouse Parallax */}
          <div
            style={{
              transform: `translate3d(${parallax.x * 0.9}px, ${parallax.y * 0.9}px, 0)`,
            }}
            className="hidden md:flex items-center justify-center w-24 h-24 rounded-3xl zaxro-gradient-bg text-white font-display font-extrabold text-xl shadow-zaxro-glow absolute top-8 right-10 animate-float-slow"
          >
            3D
          </div>
          <div
            style={{
              transform: `translate3d(${-parallax.x * 1.1}px, ${-parallax.y * 1.1}px, 0)`,
            }}
            className="hidden sm:block w-16 h-16 rounded-full border-4 border-[#38BDF8]/60 bg-white/70 absolute bottom-10 right-[26%] animate-float-reverse"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap gap-2">
                <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-[#6D28D9] border border-[#A855F7]/25 shadow-sm">
                  100+ Projects Created.
                </span>
                <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-[#0284C7] border border-[#38BDF8]/30 shadow-sm">
                  16 Years Old.
                </span>
                <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-[#25213A] border border-[#A855F7]/20 shadow-sm">
                  META IT SCHOOL Student.
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.08] zaxro-gradient-text">
                ZAXRO ZIYOYIDDINOVA
              </h1>

              <p className="font-display text-xl sm:text-2xl font-bold text-[#25213A]">
                Frontend Developer
              </p>

              <p className="text-base sm:text-lg text-[#25213A]/80 max-w-2xl leading-relaxed font-medium">
                Turning Ideas Into Digital Experiences. 2025-yil noyabr oyidan beri META IT SCHOOL&apos;da
                zamonaviy frontend dasturlash, 3D vizualizatsiya va interaktiv veb-ilovalarni yarataman.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base zaxro-btn-primary"
                >
                  Loyihalarni Ko‘rish
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/favorite-projects"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base zaxro-btn-secondary"
                >
                  <BookOpen className="w-4 h-4" />
                  3D Kitob (Favorite Projects)
                </Link>
              </div>
            </div>

            {/* Dedicated Profile Image Slot */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div
                style={{
                  transform: `translate3d(${parallax.x * 0.5}px, ${parallax.y * 0.5}px, 0)`,
                }}
                className="relative w-64 h-64 sm:w-76 sm:h-76 rounded-[36px] p-2 bg-white/90 shadow-zaxro-card border border-[#A855F7]/25 transition-transform duration-200"
              >
                <img
                  src="/images/zaxro-avatar.svg"
                  alt="Zaxro Ziyoyiddinova"
                  className="w-full h-full object-cover rounded-[30px]"
                />
                <div className="mt-3 text-center">
                  <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-[#EDE9FE] text-[#6D28D9]">
                    <Sparkles className="w-3.5 h-3.5" />
                    ZAXRO • CREATIVE DEV
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Scroll Down Indicator */}
          <div className="mt-10 flex justify-center">
            <a
              href="#statistics-overview"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#6D28D9] animate-scroll-bounce"
            >
              <span>Scroll Down</span>
              <ArrowDown className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* MY STATISTICS — NATIJALARIM */}
      <section
        id="statistics-overview"
        ref={statsRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-[#EDE9FE] text-[#6D28D9] uppercase tracking-wider">
            My Statistics
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#25213A]">
            Natijalarim va Yo‘lim
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="zaxro-card p-6 text-center">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-[#EDE9FE] text-[#6D28D9] flex items-center justify-center mb-3">
              <Code2 className="w-6 h-6" />
            </div>
            <p className="font-display text-4xl font-extrabold zaxro-gradient-text">
              {projectsCount}+
            </p>
            <p className="mt-2 font-display font-bold text-base text-[#25213A]">
              100+ Projects Created.
            </p>
          </div>

          <div className="zaxro-card p-6 text-center">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center mb-3">
              <Award className="w-6 h-6" />
            </div>
            <p className="font-display text-4xl font-extrabold zaxro-gradient-text">
              {ageCount}
            </p>
            <p className="mt-2 font-display font-bold text-base text-[#25213A]">
              16 Years Old.
            </p>
          </div>

          <div className="zaxro-card p-6 text-center">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-[#EDE9FE] text-[#6D28D9] flex items-center justify-center mb-3">
              <Sparkles className="w-6 h-6" />
            </div>
            <p className="font-display text-4xl font-extrabold zaxro-gradient-text">
              {yearCount}
            </p>
            <p className="mt-2 font-display font-bold text-base text-[#25213A]">
              2025 — Frontend Learning Started.
            </p>
          </div>

          <div className="zaxro-card p-6 text-center">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center mb-3">
              <GraduationCap className="w-6 h-6" />
            </div>
            <p className="font-display text-2xl font-extrabold zaxro-gradient-text">
              META IT SCHOOL
            </p>
            <p className="mt-2 font-display font-bold text-base text-[#25213A]">
              META IT SCHOOL — My Learning Journey.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURED SHOWCASE LINKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-[#E0F2FE] text-[#0284C7] uppercase tracking-wider">
              Featured Highlights
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#25213A]">
              Asosiy Bo‘limlar
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6D28D9] hover:text-[#0284C7] transition"
          >
            Barcha loyihalarni ko‘rish
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mainProjects.slice(0, 3).map((proj) => (
            <div key={proj.id} className="zaxro-card p-5 flex flex-col justify-between">
              <div>
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-40 object-cover rounded-2xl mb-4 border border-[#EDE9FE]"
                />
                <h3 className="font-display font-bold text-lg text-[#25213A]">{proj.title}</h3>
                <p className="mt-1.5 text-sm text-[#25213A]/75">{proj.description}</p>
              </div>
              <a
                href={proj.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold zaxro-btn-primary"
              >
                View Project
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="zaxro-card p-6 bg-[#EDE9FE]/45 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display font-bold text-xl text-[#25213A]">
                ZAXRO&apos;S FAVORITE PROJECTS (3D Kitob)
              </h3>
              <p className="mt-1 text-sm text-[#25213A]/75">
                9 ta sevimli saytni haqiqiy varaqlanadigan 3D kitob sahifasida ko‘ring.
              </p>
            </div>
            <Link
              to="/favorite-projects"
              className="shrink-0 inline-flex items-center gap-1.5 px-5 py-2.5 text-xs sm:text-sm zaxro-btn-primary"
            >
              <BookOpen className="w-4 h-4" />
              3D Kitobni Ochish
            </Link>
          </div>

          <div className="zaxro-card p-6 bg-[#E0F2FE]/55 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display font-bold text-xl text-[#25213A]">
                My Games (4 ta Interaktiv O‘yin)
              </h3>
              <p className="mt-1 text-sm text-[#25213A]/75">
                Hill Climb Racing, Minecraft, Subway Surfers va Aqlni charxlaydigan o‘yin.
              </p>
            </div>
            <Link
              to="/games"
              className="shrink-0 inline-flex items-center gap-1.5 px-5 py-2.5 text-xs sm:text-sm zaxro-btn-secondary"
            >
              <Gamepad2 className="w-4 h-4" />
              O‘yinlar Sahifasi
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
