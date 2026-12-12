import React from "react";
import { Link } from "react-router-dom";
import { Send, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative z-10 mt-20 border-t border-[#EDE9FE] bg-[#F8FAFC]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5 mb-3">
              <span className="w-9 h-9 rounded-xl zaxro-gradient-bg flex items-center justify-center text-white font-display font-bold">
                Z
              </span>
              <span className="font-display font-extrabold text-lg text-[#25213A]">
                ZAXRO ZIYOYIDDINOVA
              </span>
            </Link>
            <p className="text-sm text-[#25213A]/75 leading-relaxed">
              Frontend Developer • 16 yosh • META IT SCHOOL o‘quvchisi • 100+ loyihalar muallifi.
            </p>
          </div>

          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-[#6D28D9] mb-3">
              Sahifalar
            </h4>
            <div className="grid grid-cols-2 gap-2 text-sm font-medium">
              <Link to="/" className="hover:text-[#6D28D9] transition">Home</Link>
              <Link to="/about" className="hover:text-[#6D28D9] transition">About Me</Link>
              <Link to="/skills" className="hover:text-[#6D28D9] transition">My Skills</Link>
              <Link to="/projects" className="hover:text-[#6D28D9] transition">My Projects</Link>
              <Link to="/favorite-projects" className="hover:text-[#6D28D9] transition">Favorite Projects</Link>
              <Link to="/games" className="hover:text-[#6D28D9] transition">My Games</Link>
              <Link to="/future" className="hover:text-[#6D28D9] transition">My Future</Link>
              <Link to="/contact" className="hover:text-[#6D28D9] transition">Contact</Link>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-[#0284C7] mb-3">
              Bog‘lanish
            </h4>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://t.me/kim_.jiwoo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold zaxro-btn-primary"
              >
                <Send className="w-4 h-4" />
                Telegram
              </a>
              <a
                href="https://netlify.com/ablazovazaxro"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold zaxro-btn-secondary"
              >
                <Globe className="w-4 h-4" />
                Netlify
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#EDE9FE] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#25213A]/65">
          <p>© 2026 ZAXRO — THE CREATIVE DEVELOPER. Barcha huquqlar himoyalangan.</p>
          <p>META IT SCHOOL • Frontend Developer Portfolio</p>
        </div>
      </div>
    </footer>
  );
}
