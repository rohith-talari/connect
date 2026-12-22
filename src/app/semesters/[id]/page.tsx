import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Sparkles } from "lucide-react";
import { SEMESTERS, getSubjectsBySemester } from "@/data/bvrit-data";

export function generateStaticParams() {
  return SEMESTERS.map((s) => ({ id: String(s.id) }));
}

export default async function SemesterDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const semNum = Number(id);
  const semester = SEMESTERS.find((s) => s.id === semNum);
  if (!semester) notFound();

  const subjects = getSubjectsBySemester(semNum);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-8">
      <Link
        href="/semesters"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/75 hover:text-white"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> All Semesters
      </Link>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-mono text-xs font-bold text-violet-400">
            SEMESTER 0{semester.id}
          </span>
          <h1 className="mt-1 text-3xl font-extrabold sm:text-4xl">{semester.title}</h1>
          <p className="mt-1 text-sm text-white/75">{semester.subtitle}</p>
        </div>
        <Link
          href="/ai-studio"
          className="inline-flex items-center gap-2 rounded-full bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500"
        >
          <Sparkles className="h-3.5 w-3.5" /> AI Study Studio
        </Link>
      </div>

      {subjects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/20 bg-[#161c22]/85 p-8 text-center text-sm text-white/75 backdrop-blur-md">
          No subjects seeded for this semester yet. You can still paste any notes into AI Studio!
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {subjects.map((sub) => (
            <Link
              key={sub.slug}
              href={`/subjects/${sub.slug}`}
              className="pop-card group rounded-2xl border border-white/15 bg-[#161c22]/85 p-6 backdrop-blur-md hover:border-violet-400"
            >
              <div className="flex items-center justify-between text-xs font-mono text-white/60">
                <span className="text-violet-400">{sub.code}</span>
                <span>{sub.credits} Credits · {sub.department}</span>
              </div>
              <h2 className="mt-2 text-xl font-bold text-white group-hover:text-violet-300">
                {sub.name}
              </h2>
              <p className="mt-1.5 text-sm text-white/75">{sub.description}</p>
              <div className="mt-4 flex items-center justify-between text-xs font-semibold text-violet-400">
                <span>{sub.units.length} Units · {sub.pyqs.length} PYQs</span>
                <span className="inline-flex items-center gap-1">
                  Open subject <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
