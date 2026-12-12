import React, { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, Sparkles } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "About Me", to: "/about" },
  { label: "My Skills", to: "/skills" },
  { label: "My Projects", to: "/projects" },
  { label: "Favorite Projects", to: "/favorite-projects" },
  { label: "My Games", to: "/games" },
  { label: "My Future", to: "/future" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="zaxro-navbar-layer">
      <nav
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-white/92 backdrop-blur-xl shadow-zaxro-soft border-b border-[#A855F7]/15 py-3"
            : "bg-white/75 backdrop-blur-md border-b border-[#EDE9FE] py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <span className="w-10 h-10 rounded-2xl zaxro-gradient-bg flex items-center justify-center text-white font-display font-extrabold text-lg shadow-md group-hover:scale-105 transition">
              Z
            </span>
            <div className="leading-tight">
              <span className="font-display font-extrabold text-base sm:text-lg tracking-tight text-[#25213A] block">
                ZAXRO
              </span>
              <span className="text-[11px] font-semibold text-[#6D28D9] tracking-wider uppercase block">
                Creative Dev
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden xl:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `relative px-3.5 py-2 rounded-full text-sm font-semibold transition-all duration-200 flex items-center gap-1 ${
                      isActive
                        ? "text-[#6D28D9] bg-[#EDE9FE]"
                        : "text-[#25213A]/80 hover:text-[#6D28D9] hover:bg-[#F8FAFC]"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right Badge & Mobile Menu Button */}
          <div className="flex items-center gap-2.5">
            <Link
              to="/favorite-projects"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-[#E0F2FE] text-[#0284C7] hover:bg-[#EDE9FE] hover:text-[#6D28D9] transition"
            >
              <Sparkles className="w-3.5 h-3.5" />
              3D Book
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="xl:hidden p-2.5 rounded-xl bg-[#EDE9FE]/70 text-[#25213A] hover:bg-[#EDE9FE] transition cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="xl:hidden bg-white border-t border-[#EDE9FE] px-4 py-4 shadow-lg">
            <ul className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `block px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                        isActive
                          ? "bg-[#EDE9FE] text-[#6D28D9]"
                          : "text-[#25213A] hover:bg-[#F8FAFC]"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
