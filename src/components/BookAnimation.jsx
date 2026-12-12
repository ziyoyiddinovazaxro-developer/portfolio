import React, { useEffect, useRef, useState } from "react";
import { PageFlip } from "page-flip";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  XCircle,
  ExternalLink,
} from "lucide-react";
import { favoriteProjects } from "../data/favoriteProjects";

export default function BookAnimation() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const bookContainerRef = useRef(null);
  const flipInstanceRef = useRef(null);

  useEffect(() => {
    if (!isOpen || !bookContainerRef.current) return;

    const isMobile = window.innerWidth < 768;
    const pageWidth = isMobile ? 290 : 390;
    const pageHeight = isMobile ? 430 : 510;

    const pf = new PageFlip(bookContainerRef.current, {
      width: pageWidth,
      height: pageHeight,
      size: "fixed",
      minWidth: 260,
      maxWidth: 520,
      minHeight: 380,
      maxHeight: 620,
      showCover: true,
      useMouseEvents: true,
      mobileScrollSupport: true,
      maxShadowOpacity: 0.35,
      flippingTime: 750,
    });

    const pagesEls = bookContainerRef.current.querySelectorAll(".zaxro-flip-page");
    pf.loadFromHTML(pagesEls);

    pf.on("flip", (e) => {
      setCurrentPage(e.data);
    });

    flipInstanceRef.current = pf;

    return () => {
      try {
        pf.destroy();
      } catch {
        // ignore cleanup error
      }
      flipInstanceRef.current = null;
    };
  }, [isOpen]);

  const handleOpenBook = () => {
    setCurrentPage(0);
    setIsOpen(true);
  };

  const handleCloseBook = () => {
    setIsOpen(false);
    setCurrentPage(0);
  };

  const nextPage = () => flipInstanceRef.current?.flipNext();
  const prevPage = () => flipInstanceRef.current?.flipPrev();
  const firstPage = () => flipInstanceRef.current?.flip(0);
  const lastPage = () => {
    const total = flipInstanceRef.current?.getPageCount();
    if (typeof total === "number" && total > 0) {
      flipInstanceRef.current.flip(total - 1);
    }
  };

  if (!isOpen) {
    return (
      <div className="favorite-book-stage py-6">
        <div
          onClick={handleOpenBook}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && handleOpenBook()}
          className="closed-book-3d"
        >
          <div className="book-spine-strip" />
          <div className="book-page-edges-right" />
          <div className="book-cover-front">
            <div className="flex items-center justify-between text-xs uppercase tracking-widest text-white/85 font-semibold pl-4">
              <span>3D EDITION</span>
              <span>9 SITES</span>
            </div>

            <div className="book-cover-frame my-auto">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E0F2FE] mb-2">
                Interactive 3D Book
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight text-white">
                ZAXRO&apos;S FAVORITE PROJECTS
              </h2>
              <div className="mt-4 w-16 h-1 mx-auto rounded-full bg-[#38BDF8]" />
            </div>

            <div className="text-center text-xs text-white/90 font-medium pl-4">
              Kitobni ochish uchun bosing yoki pastdagi tugmadan foydalaning
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleOpenBook}
          className="mt-9 inline-flex items-center gap-2.5 px-7 py-3.5 text-sm sm:text-base zaxro-btn-primary cursor-pointer"
        >
          <BookOpen className="w-5 h-5" />
          Open Book
        </button>
      </div>
    );
  }

  return (
    <div className="favorite-book-stage py-4">
      <div className="flipbook-shell">
        <div ref={bookContainerRef}>
          {/* Front Cover inside FlipBook */}
          <div className="zaxro-flip-page zaxro-page-cover" data-density="hard">
            <div>
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-white/20 text-white">
                ZAXRO ZIYOYIDDINOVA
              </span>
            </div>
            <div className="text-center my-auto">
              <p className="text-xs uppercase tracking-[0.22em] text-[#E0F2FE] font-semibold mb-2">
                Sevimli Loyihalar Kitobi
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-snug">
                ZAXRO&apos;S FAVORITE PROJECTS
              </h3>
              <p className="mt-3 text-xs sm:text-sm text-white/85">
                Sahifalarni o‘ngdan chapga varaqlang yoki suring
              </p>
            </div>
            <div className="text-center text-xs text-white/80 font-medium">
              9 ta maxsus tanlangan sayt
            </div>
          </div>

          {/* 9 Favorite Project Pages */}
          {favoriteProjects.map((item) => (
            <div key={item.id} className="zaxro-flip-page zaxro-page">
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-[#6D28D9] mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#EDE9FE]">
                    {item.badge}
                  </span>
                  <span>Sahifa #{item.pageNumber}</span>
                </div>

                <div className="zaxro-page-image-box">
                  <img src={item.image} alt={item.title} />
                </div>

                <h3 className="mt-3 font-display font-extrabold text-lg sm:text-xl text-[#25213A]">
                  {item.title}
                </h3>
                <p className="text-xs font-semibold text-[#0284C7] mt-0.5">
                  {item.tagline}
                </p>
                <p className="mt-2 text-xs sm:text-sm text-[#25213A]/75 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[#EDE9FE] flex items-center justify-between">
                <span className="text-[11px] font-semibold text-[#25213A]/60">
                  {item.id} / {favoriteProjects.length}
                </span>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold zaxro-btn-primary"
                >
                  View Website
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}

          {/* Back Cover */}
          <div className="zaxro-flip-page zaxro-page-cover" data-density="hard">
            <div className="my-auto text-center">
              <p className="text-xs uppercase tracking-[0.2em] text-[#E0F2FE] font-semibold">
                Yakuniy Sahifa
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold text-white">
                ZAXRO&apos;S FAVORITE PROJECTS
              </h3>
              <p className="mt-3 text-xs sm:text-sm text-white/85">
                Barcha 9 ta sevimli sayt bilan tanishib chiqdingiz.
              </p>
            </div>
            <div className="text-center text-xs text-white/80">
              META IT SCHOOL • Frontend Developer
            </div>
          </div>
        </div>
      </div>

      {/* Book Controls */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={firstPage}
          className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold zaxro-btn-secondary cursor-pointer"
        >
          <ChevronsLeft className="w-4 h-4" />
          First Page
        </button>
        <button
          type="button"
          onClick={prevPage}
          className="inline-flex items-center gap-1 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold zaxro-btn-secondary cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          Previous Page
        </button>
        <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-[#EDE9FE] text-[#6D28D9]">
          Sahifa: {currentPage + 1}
        </span>
        <button
          type="button"
          onClick={nextPage}
          className="inline-flex items-center gap-1 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold zaxro-btn-primary cursor-pointer"
        >
          Next Page
          <ChevronRight className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={lastPage}
          className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold zaxro-btn-secondary cursor-pointer"
        >
          Last Page
          <ChevronsRight className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={handleCloseBook}
          className="inline-flex items-center gap-1 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-[#E0F2FE] text-[#0284C7] hover:bg-[#EDE9FE] transition cursor-pointer"
        >
          <XCircle className="w-4 h-4" />
          Close Book
        </button>
      </div>
    </div>
  );
}
