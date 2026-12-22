import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Flame,
  FileText,
  Sparkles,
  Target,
  HelpCircle,
} from "lucide-react";
import { SUBJECTS, getSubjectBySlug } from "@/data/bvrit-data";

export function generateStaticParams() {
  return SUBJECTS.map((s) => ({ slug: s.slug }));
}

export default async function SubjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const subject = getSubjectBySlug(slug);
  if (!subject) notFound();

  const badgeClass = (freq: string) => {
    if (freq === "high") return "bg-rose-500/20 text-rose-300 border border-rose-400/30";
    if (freq === "medium") return "bg-amber-500/20 text-amber-300 border border-amber-400/30";
    return "bg-white/10 text-white/75 border border-white/15";
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-10">
      <Link
        href={`/semesters/${subject.semester}`}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/75 hover:text-white"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Semester {subject.semester}
      </Link>

      {/* Header */}
      <div className="rounded-3xl border border-white/15 bg-[#161c22]/85 p-7 sm:p-9 backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/70">
          <span className="rounded-full bg-violet-500/20 px-3 py-1 font-semibold text-violet-300">
            {subject.code}
          </span>
          <span>Semester {subject.semester}</span>
          <span>·</span>
          <span>{subject.credits} Credits</span>
          <span>·</span>
          <span>{subject.department}</span>
        </div>

        <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
          {subject.name}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-white/80">{subject.description}</p>

        {/* AI Quick Actions */}
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={`/ai-studio?subject=${subject.slug}&mode=target-marks`}
            className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-500"
          >
            <Target className="h-4 w-4" />
            Plan for Target Marks
          </Link>
          <Link
            href={`/ai-studio?subject=${subject.slug}&mode=summarize`}
            className="inline-flex items-center gap-2 rounded-full bg-violet-600 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-violet-500"
          >
            <Sparkles className="h-4 w-4" />
            Summarize Unit Notes with AI
          </Link>
          <Link
            href={`/ai-studio?subject=${subject.slug}&mode=quiz`}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-white/20"
          >
            <HelpCircle className="h-4 w-4" />
            Generate Practice Questions
          </Link>
        </div>

        {/* Exam Pattern */}
        <div className="mt-7 grid gap-3 rounded-2xl border border-white/10 bg-black/25 p-4 sm:grid-cols-3 text-xs">
          <div>
            <span className="font-semibold text-white/60">Marks Split</span>
            <p className="mt-0.5 font-bold text-white">
              Mid: {subject.examPattern.midMarks}M · End-Sem: {subject.examPattern.endSemMarks}M
            </p>
          </div>
          <div>
            <span className="font-semibold text-white/60">Part A</span>
            <p className="mt-0.5 font-medium text-white/90">{subject.examPattern.partADetails}</p>
          </div>
          <div>
            <span className="font-semibold text-white/60">Part B</span>
            <p className="mt-0.5 font-medium text-white/90">{subject.examPattern.partBDetails}</p>
          </div>
        </div>
      </div>

      {/* Unit-wise Syllabus & Notes */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Unit-wise Syllabus, Notes &amp; Weightage</h2>
        <div className="grid gap-4">
          {subject.units.map((unit) => (
            <div
              key={unit.unitNumber}
              className="rounded-2xl border border-white/15 bg-[#161c22]/85 p-6 backdrop-blur-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="rounded-lg bg-violet-600 px-2.5 py-1 font-mono text-xs font-bold text-white">
                    UNIT {unit.unitNumber}
                  </span>
                  <h3 className="text-lg font-bold">{unit.title}</h3>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 ${badgeClass(unit.pyqFrequency)}`}>
                    <Flame className="h-3 w-3" />
                    {unit.pyqFrequency.toUpperCase()} PYQ FREQUENCY
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-white">
                    ~{unit.expectedMarks} Marks
                  </span>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {unit.topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full border border-white/15 bg-black/25 px-3 py-1 text-xs text-white/85"
                  >
                    {topic}
                  </span>
                ))}
              </div>

              <div className="mt-4 rounded-xl border border-white/10 bg-black/25 p-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white/80">
                    <FileText className="h-3.5 w-3.5 text-violet-400" />
                    Quick Unit Notes
                  </span>
                  <Link
                    href={`/ai-studio?subject=${subject.slug}&unit=${unit.unitNumber}&mode=summarize`}
                    className="text-xs font-semibold text-violet-400 hover:underline"
                  >
                    AI Summarize this unit →
                  </Link>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-white/80">{unit.sampleNotes}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PYQ Bank */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Previous Year Questions (PYQs)</h2>
        {subject.pyqs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/20 bg-[#161c22]/85 p-6 text-sm text-white/75">
            No PYQs seeded for this subject yet.
          </div>
        ) : (
          <div className="grid gap-3">
            {subject.pyqs.map((pyq) => (
              <div
                key={pyq.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-white/15 bg-[#161c22]/85 p-5 backdrop-blur-md sm:flex-row sm:items-center"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                    <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-white">
                      {pyq.year} · {pyq.examType}
                    </span>
                    <span className="rounded-full bg-violet-500/20 px-2.5 py-0.5 text-violet-300">
                      Unit {pyq.unit} · {pyq.marks}M
                    </span>
                    <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 text-amber-300">
                      {pyq.frequencyTag}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-white">{pyq.question}</p>
                </div>
                <Link
                  href={`/ai-studio?subject=${subject.slug}&mode=quiz&q=${encodeURIComponent(
                    pyq.question
                  )}`}
                  className="shrink-0 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20"
                >
                  Solve with AI →
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
