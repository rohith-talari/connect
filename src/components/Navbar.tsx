"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="font-minecraft fixed top-0 left-0 right-0 z-40 flex h-14 items-center justify-between bg-[#2e3842]/85 px-5 backdrop-blur-md border-b border-white/10">
        <Link href="/" className="flex items-center gap-3">
          <img src="/k0m1/logo.png" alt="BVRIT Connect" className="h-9 w-9 object-contain" />
          <span className="text-sm font-extrabold tracking-[0.2em] uppercase text-white">
            BVRIT CONNECT
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <nav className="hidden md:flex items-center gap-6 text-xs font-bold tracking-[0.16em] uppercase text-white/85">
            <Link href="/semesters" className="hover:text-[#21b2a6] transition-colors">
              Semesters
            </Link>
            <Link href="/ai-studio" className="hover:text-[#21b2a6] transition-colors">
              AI Studio
            </Link>
            <Link href="/gpa" className="hover:text-[#21b2a6] transition-colors">
              GradeTrack
            </Link>
            <Link href="/study-plus" className="hover:text-[#21b2a6] transition-colors">
              StudyHub
            </Link>
          </nav>

          <button
            onClick={() => setMenuOpen(true)}
            className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase text-white hover:text-[#21b2a6]"
          >
            <span>MENU</span>
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Slide-out Teal Menu matching k0m1d3v */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm">
          <div className="w-72 bg-[#21b2a6] p-8 text-white shadow-2xl flex flex-col justify-between animate-pop-in">
            <div>
              <div className="flex items-center justify-between border-b border-white/25 pb-4">
                <span className="text-xs font-extrabold tracking-[0.2em] uppercase">
                  BVRIT Connect
                </span>
                <button onClick={() => setMenuOpen(false)} aria-label="Close menu">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <ul className="mt-6 space-y-4 text-sm font-bold tracking-[0.14em] uppercase">
                <li>
                  <Link href="/" onClick={() => setMenuOpen(false)} className="block py-1 hover:opacity-75">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/semesters" onClick={() => setMenuOpen(false)} className="block py-1 hover:opacity-75">
                    Semesters (I–VIII)
                  </Link>
                </li>
                <li>
                  <Link href="/ai-studio?mode=target-marks" onClick={() => setMenuOpen(false)} className="block py-1 hover:opacity-75">
                    Target Marks AI
                  </Link>
                </li>
                <li>
                  <Link href="/ai-studio?mode=summarize" onClick={() => setMenuOpen(false)} className="block py-1 hover:opacity-75">
                    AI Notes Summarizer
                  </Link>
                </li>
                <li>
                  <Link href="/gpa" onClick={() => setMenuOpen(false)} className="block py-1 hover:opacity-75">
                    GradeTrack
                  </Link>
                </li>
                <li>
                  <Link href="/study-plus" onClick={() => setMenuOpen(false)} className="block py-1 hover:opacity-75">
                    StudyHub
                  </Link>
                </li>
              </ul>
            </div>
            <p className="text-xs text-white/80">
              BVRIT Academic Companion · Powered by Gemini AI
            </p>
          </div>
        </div>
      )}
    </>
  );
}
