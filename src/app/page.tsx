import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  FileText,
  Sparkles,
  Target,
  Timer,
  BrainCircuit,
} from "lucide-react";
import { SEMESTERS, SUBJECTS } from "@/data/bvrit-data";

export default function HomePage() {
  const featuredSubjects = SUBJECTS.filter((s) =>
    ["data-structures", "operating-systems", "machine-learning", "matrices-and-calculus"].includes(
      s.slug
    )
  );

  return (
    <div className="text-white">
      {/* Top Promo Strip (like thehelpers.tech) */}
      <div className="border-b border-white/15 bg-violet-950/75 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <p className="text-xs sm:text-sm text-white/90">
            <strong className="text-violet-300">Exams coming up?</strong> Summarize your unit notes
            &amp; plan what to study for your exact target marks with Gemini AI.
          </p>
          <div className="flex items-center gap-2">
            <Link
              href="/ai-studio?mode=target-marks"
              className="inline-flex items-center gap-1 rounded-full bg-violet-600 px-3.5 py-1 text-xs font-bold text-white transition hover:bg-violet-500"
            >
              Target Marks AI <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/ai-studio?mode=summarize"
              className="rounded-full border border-white/30 bg-white/10 px-3.5 py-1 text-xs font-semibold text-white transition hover:bg-white/20"
            >
              Summarize Notes
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-12">
        {/* Hero Split (Matches screenshot composition over Minecraft banner.jpg) */}
        <section className="font-minecraft grid items-center gap-8 md:grid-cols-12 animate-pop-in">
          <div className="md:col-span-7 space-y-3">
            <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-white/70">
              MADE FOR YOUR SEMESTER
            </p>
            <h1 className="text-4xl font-black tracking-tight leading-[1.03] sm:text-6xl">
              Your revision.
              <br />
              <span className="text-violet-400">Simplified.</span>
            </h1>
            <p className="pt-1 text-base text-white/80 sm:text-lg">
              Find notes, PYQs and AI study resources for BVRIT.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/ai-studio"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/80 hover:text-white"
              >
                Open AI Study Studio <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="md:col-span-5 flex justify-center md:justify-end">
            <div className="pop-card relative flex h-56 w-56 sm:h-64 sm:w-64 items-center justify-center rounded-full bg-violet-500/20 border border-violet-400/30 backdrop-blur-md shadow-2xl">
              <img
                src="/k0m1/logo.png"
                alt="BVRIT Connect Mascot"
                className="h-40 w-40 object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]"
              />
            </div>
          </div>
        </section>

        {/* Choose your semester (Exact 4x2 Card Grid from screenshot) */}
        <section className="space-y-5 animate-pop-in">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-violet-400" />
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Choose your semester
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SEMESTERS.map((sem, idx) => {
              const tinted = idx === 0 || idx === 3 || idx === 4 || idx === 7;
              return (
                <Link
                  key={sem.id}
                  href={`/semesters/${sem.id}`}
                  className={`pop-card group flex items-center justify-between rounded-2xl border p-6 backdrop-blur-md ${
                    tinted
                      ? "border-violet-400/35 bg-violet-950/60 hover:border-violet-400"
                      : "border-white/15 bg-[#161c22]/75 hover:border-violet-400/70"
                  }`}
                >
                  <div>
                    <span className="block text-3xl font-extrabold tracking-tight text-violet-400">
                      0{sem.id}
                    </span>
                    <span className="mt-1.5 block text-sm font-medium text-white/85">
                      {sem.title}
                    </span>
                  </div>
                  <ArrowRight className="h-5 w-5 text-violet-400 transition-transform group-hover:translate-x-1" />
                </Link>
              );
            })}
          </div>
        </section>

        {/* AI Study Tools Row */}
        <section className="space-y-4">
          <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
            AI Study Tools &amp; Quick Utilities
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            <Link
              href="/ai-studio?mode=target-marks"
              className="pop-card rounded-2xl border border-white/15 bg-[#161c22]/80 p-6 backdrop-blur-md hover:border-violet-400"
            >
              <Target className="h-6 w-6 text-violet-400" />
              <h3 className="mt-3 text-lg font-bold">Target Marks Planner</h3>
              <p className="mt-1.5 text-xs text-white/75 leading-relaxed">
                Set your target score (e.g., 45/60) &amp; days left. AI tells you what to study
                first by PYQ weightage.
              </p>
            </Link>

            <Link
              href="/ai-studio?mode=summarize"
              className="pop-card rounded-2xl border border-white/15 bg-[#161c22]/80 p-6 backdrop-blur-md hover:border-violet-400"
            >
              <FileText className="h-6 w-6 text-violet-400" />
              <h3 className="mt-3 text-lg font-bold">AI Notes Summarizer</h3>
              <p className="mt-1.5 text-xs text-white/75 leading-relaxed">
                Paste notes or load any unit to generate 5-minute cheat sheets, formulas, and
                flashcards.
              </p>
            </Link>

            <Link
              href="/ai-studio?mode=quiz"
              className="pop-card rounded-2xl border border-white/15 bg-[#161c22]/80 p-6 backdrop-blur-md hover:border-violet-400"
            >
              <BrainCircuit className="h-6 w-6 text-violet-400" />
              <h3 className="mt-3 text-lg font-bold">PYQ Solver &amp; Mock</h3>
              <p className="mt-1.5 text-xs text-white/75 leading-relaxed">
                Get step-by-step 10-mark PYQ answers or generate BVRIT-pattern practice papers.
              </p>
            </Link>
          </div>
        </section>

        {/* Popular Subjects + GPA+ / Study+ */}
        <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {featuredSubjects.slice(0, 2).map((sub) => (
            <Link
              key={sub.slug}
              href={`/subjects/${sub.slug}`}
              className="pop-card rounded-2xl border border-white/15 bg-[#161c22]/80 p-5 backdrop-blur-md hover:border-violet-400"
            >
              <span className="font-mono text-xs font-bold text-violet-400">{sub.code}</span>
              <h3 className="mt-1 text-base font-bold">{sub.name}</h3>
              <p className="mt-1 text-xs text-white/70 line-clamp-2">{sub.description}</p>
            </Link>
          ))}

          <Link
            href="/gpa"
            className="pop-card flex flex-col justify-between rounded-2xl border border-white/15 bg-[#161c22]/80 p-5 backdrop-blur-md hover:border-violet-400"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-400">
                <Calculator className="h-4 w-4" /> GradeTrack
              </span>
              <h3 className="mt-1.5 text-base font-bold">SGPA &amp; Grade Planner</h3>
            </div>
            <span className="mt-3 text-xs font-semibold text-white/70">Open →</span>
          </Link>

          <Link
            href="/study-plus"
            className="pop-card flex flex-col justify-between rounded-2xl border border-white/15 bg-[#161c22]/80 p-5 backdrop-blur-md hover:border-violet-400"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-400">
                <Timer className="h-4 w-4" /> StudyHub
              </span>
              <h3 className="mt-1.5 text-base font-bold">25:00 Focus &amp; Notes</h3>
            </div>
            <span className="mt-3 text-xs font-semibold text-white/70">Start →</span>
          </Link>
        </section>
      </div>
    </div>
  );
}
