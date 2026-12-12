import React from "react";
import BookAnimation from "../components/BookAnimation";

export default function FavoriteProjects() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="text-center max-w-3xl mx-auto">
        <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-[#EDE9FE] text-[#6D28D9] uppercase tracking-wider">
          Favorite Projects • 3D Book
        </span>
        <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold zaxro-gradient-text">
          ZAXRO&apos;S FAVORITE PROJECTS
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#25213A]/75">
          Mening eng yoqtirgan 9 ta kreativ saytim maxsus 3D kitob sahifalarida. Kitobni oching va sahifalarni varaqlang!
        </p>
      </div>

      <BookAnimation />
    </div>
  );
}
