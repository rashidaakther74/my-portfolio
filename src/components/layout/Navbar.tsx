"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  FiHome,
  FiUser,
  FiCpu,
  FiCode,
  FiLayers,
  FiMail,
  FiMenu,
  FiX,
  FiSend
} from "react-icons/fi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [catSpeech, setCatSpeech] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { path: "/", name: "Home", icon: FiHome },
    { path: "/about", name: "About", icon: FiUser },
    { path: "/services", name: "Services", icon: FiCpu },
    { path: "/skills", name: "Skills", icon: FiCode },
    { path: "/experience", name: "Experience", icon: FiCode },
    { path: "/projects", name: "Projects", icon: FiLayers },
    { path: "/contact", name: "Contact", icon: FiMail },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleCatClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCatSpeech(true);
    setTimeout(() => setCatSpeech(false), 2600);
  };

  return (
    <>
      {/* Keyframe animations for Navbar Cat */}
      <style jsx global>{`
        @keyframes navCatTail {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(18deg); }
        }
        @keyframes navCatEarLeft {
          0%, 90%, 100% { transform: rotate(0deg); }
          93% { transform: rotate(-8deg); }
          96% { transform: rotate(6deg); }
        }
        @keyframes navCatEarRight {
          0%, 90%, 100% { transform: rotate(0deg); }
          93% { transform: rotate(8deg); }
          96% { transform: rotate(-6deg); }
        }
        @keyframes navCatBlink {
          0%, 94%, 98%, 100% { transform: scaleY(1); }
          96% { transform: scaleY(0.1); }
        }
        @keyframes navCatFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-2.5px); }
        }
        .anim-nav-tail {
          transform-origin: 80px 75px;
          animation: navCatTail 2.4s ease-in-out infinite;
        }
        .anim-nav-ear-l {
          transform-origin: 32px 35px;
          animation: navCatEarLeft 3.8s ease-in-out infinite;
        }
        .anim-nav-ear-r {
          transform-origin: 68px 35px;
          animation: navCatEarRight 4.2s ease-in-out infinite 0.4s;
        }
        .anim-nav-blink {
          transform-origin: 50% 52%;
          animation: navCatBlink 3.2s infinite;
        }
        .anim-nav-body {
          animation: navCatFloat 3s ease-in-out infinite;
        }
      `}</style>

      <header className="fixed top-0 left-0 right-0 z-50 w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">

            {/* Brand Logo & Mounted Cat */}
            <div className="relative flex items-center">

              {/* Cute Interactive Mounted Cat */}
              <div
                onClick={handleCatClick}
                className="absolute -top-3.5 left-4 sm:-top-4 sm:left-4 z-30 cursor-pointer select-none"
              >
                {/* Speech Bubble - Fully Visible on Click */}
                <div
                  className={`absolute top-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-teal-400 text-zinc-950 font-mono text-[10px] font-extrabold px-2.5 py-1 rounded-md shadow-2xl border border-teal-300 pointer-events-none transition-all duration-300 z-50 ${catSpeech
                      ? "opacity-100 translate-y-0 scale-100"
                      : "opacity-0 -translate-y-1 scale-90"
                    }`}
                >
                  Meow! Welcome~ 🐾
                  {/* Little speech pointer triangle pointing up */}
                  <span className="absolute -top-1 left-1/2 -translate-x-1/2 border-4 border-transparent border-b-teal-400"></span>
                </div>

                {/* Animated Cat SVG */}
                <div className="w-8 h-8 sm:w-9 sm:h-9 relative anim-nav-body drop-shadow-[0_4px_10px_rgba(20,184,166,0.6)] hover:scale-110 transition-transform">
                  <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                    <path
                      d="M72 70 C88 68, 98 48, 88 38 C80 30, 72 44, 76 56"
                      stroke="#14b8a6"
                      strokeWidth="5"
                      strokeLinecap="round"
                      fill="none"
                      className="anim-nav-tail"
                    />
                    <ellipse cx="50" cy="68" rx="26" ry="18" fill="#090d16" stroke="#14b8a6" strokeWidth="2.5" />
                    <g className="anim-nav-ear-l">
                      <polygon points="26,38 14,14 42,24" fill="#090d16" stroke="#14b8a6" strokeWidth="2.5" />
                      <polygon points="27,34 18,18 38,25" fill="#f472b6" />
                    </g>
                    <g className="anim-nav-ear-r">
                      <polygon points="74,38 86,14 58,24" fill="#090d16" stroke="#14b8a6" strokeWidth="2.5" />
                      <polygon points="73,34 82,18 62,25" fill="#f472b6" />
                    </g>
                    <circle cx="50" cy="46" r="25" fill="#0d1527" stroke="#14b8a6" strokeWidth="2.5" />
                    <g className="anim-nav-blink">
                      <ellipse cx="39" cy="44" rx="4.5" ry="5.5" fill="#2dd4bf" />
                      <circle cx="37.5" cy="42" r="1.5" fill="#ffffff" />
                      <ellipse cx="61" cy="44" rx="4.5" ry="5.5" fill="#2dd4bf" />
                      <circle cx="59.5" cy="42" r="1.5" fill="#ffffff" />
                    </g>
                    <circle cx="32" cy="52" r="3.5" fill="#fb7185" opacity="0.6" />
                    <circle cx="68" cy="52" r="3.5" fill="#fb7185" opacity="0.6" />
                    <polygon points="50,50 47,47 53,47" fill="#fb7185" />
                    <path d="M46 52 Q50 55 54 52" stroke="#e2e8f0" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                    <line x1="16" y1="46" x2="30" y2="48" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
                    <line x1="15" y1="52" x2="30" y2="52" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
                    <line x1="84" y1="46" x2="70" y2="48" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
                    <line x1="85" y1="52" x2="70" y2="52" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
                    <ellipse cx="42" cy="68" rx="4.5" ry="3.5" fill="#14b8a6" />
                    <ellipse cx="58" cy="68" rx="4.5" ry="3.5" fill="#14b8a6" />
                  </svg>
                </div>
              </div>

              {/* Logo Link */}
              <Link
                href="/"
                className="group flex items-center gap-2.5 focus:outline-none"
              >
                <div className="relative w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-500 p-[1px] shadow-lg shadow-emerald-500/20 group-hover:shadow-emerald-500/40 transition-all duration-300">
                  <div className="relative w-full h-full rounded-[11px] bg-slate-950 overflow-hidden flex items-center justify-center">
                    <Image
                      src="/assets/rashi.png"
                      alt="Rashida Logo"
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="36px"
                      priority
                    />
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="text-base font-bold tracking-tight text-white group-hover:text-emerald-300 transition-colors font-mono">
                    Rashida<span className="text-emerald-400">.dev</span>
                  </span>
                  <span className="text-[10px] font-mono text-slate-400 tracking-wider uppercase -mt-1">
                    Full-Stack Engineer
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-1 p-1 rounded-full border border-slate-800/80 bg-slate-900/40 backdrop-blur-md">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.path;

                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    className={`relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${isActive
                        ? "text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 shadow-sm shadow-emerald-500/10"
                        : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                      }`}
                  >
                    <Icon className={`text-sm ${isActive ? "text-emerald-400" : "text-slate-400"}`} />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Desktop CTA Button */}
            <div className="hidden md:flex items-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold text-xs tracking-wide transition-all duration-200 shadow-md shadow-emerald-500/20 hover:shadow-emerald-500/35 hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Let's Talk</span>
                <FiSend className="text-xs" />
              </Link>
            </div>

            {/* Mobile Hamburger Toggle Button */}
            <div className="flex md:hidden">
              <button
                onClick={toggleMenu}
                className="p-2 rounded-lg border border-slate-800 bg-slate-900/60 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors focus:outline-none"
                aria-label={isOpen ? "Close menu" : "Open menu"}
              >
                {isOpen ? <FiX size={20} /> : <FiMenu size={20} />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Animated Dropdown Menu */}
        {isOpen && (
          <div className="md:hidden border-t border-slate-800/80 bg-slate-950/95 backdrop-blur-2xl px-4 pt-3 pb-6 flex flex-col gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.path;

              return (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={toggleMenu}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${isActive
                      ? "text-emerald-300 bg-emerald-500/15 border border-emerald-500/30"
                      : "text-slate-300 hover:text-white hover:bg-slate-900/60"
                    }`}
                >
                  <Icon className={`text-base ${isActive ? "text-emerald-400" : "text-slate-400"}`} />
                  <span>{item.name}</span>
                </Link>
              );
            })}

            <div className="pt-2">
              <Link
                href="/contact"
                onClick={toggleMenu}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-md shadow-emerald-500/20"
              >
                <span>Let's Talk</span>
                <FiSend className="text-xs" />
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Navbar;