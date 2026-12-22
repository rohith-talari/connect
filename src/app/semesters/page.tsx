"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, ArrowUpRight } from "lucide-react";
import { SEMESTERS, SUBJECTS, searchSubjects } from "@/data/bvrit-data";

export default function SemestersPage() {
  const [query, setQuery] = useState("");
  const [selectedSem, setSelectedSem] = useState<number | "all">("all");

  const filtered = searchSubjects(query).filter((s) =>
    selectedSem === "all" ? true : s.semester === selectedSem
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-400">
          BVRIT Academic Hub
        </p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Semesters &amp; Subjects
        </h1>
        <p className="mt-2 text-sm text-white/75">
          Pick a semester or search by subject name, course code, or unit topic.
        </p>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search e.g. AVL tree, Banker's algorithm, CS301PC, ML..."
            className="w-full rounded-2xl border border-white/15 bg-[#161c22]/85 py-3 pl-10 pr-4 text-sm text-white placeholder-white/45 backdrop-blur-md outline-none focus:border-violet-400"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setSelectedSem("all")}
            className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${
              selectedSem === "all"
                ? "bg-violet-600 text-white"
                : "border border-white/15 bg-[#161c22]/80 text-white/80 hover:border-violet-400"
            }`}
          >
            All ({SUBJECTS.length})
          </button>
          {SEMESTERS.map((sem) => (
            <button
              key={sem.id}
              onClick={() => setSelectedSem(sem.id)}
              className={`rounded-full px-3 py-2 text-xs font-semibold transition ${
                selectedSem === sem.id
                  ? "bg-violet-600 text-white"
                  : "border border-white/15 bg-[#161c22]/80 text-white/80 hover:border-violet-400"
              }`}
            >
              Sem {sem.roman}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/20 bg-[#161c22]/80 p-10 text-center backdrop-blur-md">
          <p className="font-semibold">No matching subjects found.</p>
          <p className="mt-1 text-sm text-white/70">
            Try clearing your search or use the AI Studio to paste your own notes!
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((sub) => (
            <Link
              key={sub.slug}
              href={`/subjects/${sub.slug}`}
              className="pop-card group flex flex-col justify-between rounded-2xl border border-white/15 bg-[#161c22]/85 p-5 backdrop-blur-md hover:border-violet-400"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-white/60">
                  <span className="text-violet-400">{sub.code}</span>
                  <span>Sem {sub.semester}</span>
                </div>
                <h2 className="mt-2 text-lg font-bold text-white group-hover:text-violet-300">
                  {sub.name}
                </h2>
                <p className="mt-1.5 text-xs text-white/75 line-clamp-2">
                  {sub.description}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs font-medium text-white/75">
                <span>{sub.units.length} Units · {sub.pyqs.length} PYQs</span>
                <span className="inline-flex items-center gap-1 font-semibold text-violet-400">
                  Open <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
