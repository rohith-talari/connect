"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  BrainCircuit,
  Copy,
  Check,
  FileText,
  Loader2,
  Sparkles,
  Target,
  Upload,
} from "lucide-react";
import { SUBJECTS } from "@/data/bvrit-data";

type Mode = "summarize" | "target-marks" | "quiz";

function RichMarkdown({ content }: { content: string }) {
  const lines = content.split("\n");
  return (
    <div className="font-times space-y-2.5 text-base leading-relaxed text-[var(--fg)]">
      {lines.map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={i} className="h-1.5" />;
        if (trimmed.startsWith("### ")) {
          return (
            <h3 key={i} className="text-base font-extrabold text-indigo-600 dark:text-indigo-400 pt-2">
              {trimmed.replace("### ", "")}
            </h3>
          );
        }
        if (trimmed.startsWith("## ")) {
          return (
            <h2 key={i} className="text-lg font-extrabold text-[var(--fg)] pt-2">
              {trimmed.replace("## ", "")}
            </h2>
          );
        }
        if (trimmed.startsWith("> ")) {
          return (
            <blockquote
              key={i}
              className="rounded-xl border-l-4 border-indigo-500 bg-[var(--surface-alt)] px-3.5 py-2 text-xs text-[var(--fg-muted)]"
            >
              {trimmed.replace("> ", "")}
            </blockquote>
          );
        }
        // Format **bold** inline
        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        return (
          <p key={i} className={trimmed.startsWith("-") || trimmed.startsWith("*") ? "pl-3" : ""}>
            {parts.map((part, idx) =>
              part.startsWith("**") && part.endsWith("**") ? (
                <strong key={idx} className="font-bold text-[var(--fg)]">
                  {part.slice(2, -2)}
                </strong>
              ) : (
                <span key={idx}>{part}</span>
              )
            )}
          </p>
        );
      })}
    </div>
  );
}

export function AiStudioClient() {
  const searchParams = useSearchParams();
  const initialMode = (searchParams.get("mode") as Mode) || "target-marks";
  const initialSubject = searchParams.get("subject") || SUBJECTS[2].slug;
  const initialUnit = Number(searchParams.get("unit") || 1);
  const initialQ = searchParams.get("q") || "";

  const [mode, setMode] = useState<Mode>(
    ["summarize", "target-marks", "quiz"].includes(initialMode)
      ? initialMode
      : "target-marks"
  );
  const [subjectSlug, setSubjectSlug] = useState(initialSubject);

  const [notes, setNotes] = useState("");
  const [detailLevel, setDetailLevel] = useState<"exam" | "crash" | "flashcards">("exam");

  const [targetMarks, setTargetMarks] = useState(45);
  const [totalMarks, setTotalMarks] = useState(60);
  const [daysLeft, setDaysLeft] = useState(4);
  const [hoursPerDay, setHoursPerDay] = useState(3);
  const [currentLevel, setCurrentLevel] = useState<"zero" | "basics" | "revision">("basics");

  const [quizType, setQuizType] = useState<"mock" | "solve">(initialQ ? "solve" : "mock");
  const [question, setQuestion] = useState(initialQ);

  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [aiMode, setAiMode] = useState<"gemini" | "demo" | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const selectedSubject = SUBJECTS.find((s) => s.slug === subjectSlug) || SUBJECTS[0];

  useEffect(() => {
    const unitObj =
      selectedSubject.units.find((u) => u.unitNumber === initialUnit) ||
      selectedSubject.units[0];
    if (unitObj && !notes) {
      setNotes(
        `${selectedSubject.name} — Unit ${unitObj.unitNumber}: ${unitObj.title}\nTopics: ${unitObj.topics.join(", ")}\n\n${unitObj.sampleNotes}`
      );
    }
  }, [selectedSubject, initialUnit, notes]);

  const loadUnitNotes = (unitNum: number) => {
    const u = selectedSubject.units.find((item) => item.unitNumber === unitNum);
    if (u) {
      setNotes(
        `${selectedSubject.name} — Unit ${u.unitNumber}: ${u.title}\nTopics: ${u.topics.join(", ")}\n\n${u.sampleNotes}`
      );
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    setNotes(text.slice(0, 12000));
  };

  const runAction = async () => {
    setLoading(true);
    setError("");
    setOutput("");
    try {
      let res: Response;
      if (mode === "summarize") {
        res = await fetch("/api/ai/summarize", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            notes,
            subjectName: selectedSubject.name,
            detailLevel,
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to summarize");
        setOutput(data.summary);
        setAiMode(data.mode);
      } else if (mode === "target-marks") {
        res = await fetch("/api/ai/target-marks", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            subjectSlug,
            targetMarks,
            totalMarks,
            daysLeft,
            hoursPerDay,
            currentLevel,
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to generate plan");
        setOutput(data.plan);
        setAiMode(data.mode);
      } else {
        res = await fetch("/api/ai/quiz", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            subjectSlug,
            mode: quizType,
            question,
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to run AI solver");
        setOutput(data.output);
        setAiMode(data.mode);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const copyOutput = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 space-y-4">
      {/* Compact Header + Tabs */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setMode("target-marks")}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
              mode === "target-marks"
                ? "bg-emerald-600 text-white shadow-sm"
                : "border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
            }`}
          >
            <Target className="h-3.5 w-3.5" />
            Target Marks Planner
          </button>
          <button
            onClick={() => setMode("summarize")}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
              mode === "summarize"
                ? "bg-indigo-600 text-white shadow-sm"
                : "border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
            }`}
          >
            <FileText className="h-3.5 w-3.5" />
            Summarize Notes
          </button>
          <button
            onClick={() => setMode("quiz")}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
              mode === "quiz"
                ? "bg-amber-600 text-white shadow-sm"
                : "border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
            }`}
          >
            <BrainCircuit className="h-3.5 w-3.5" />
            PYQ Solver &amp; Mock
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline text-xs font-semibold text-[var(--fg-muted)]">
            Subject:
          </span>
          <select
            value={subjectSlug}
            onChange={(e) => {
              setSubjectSlug(e.target.value);
              const nextSub = SUBJECTS.find((s) => s.slug === e.target.value);
              if (nextSub?.units[0]) {
                setNotes(
                  `${nextSub.name} — Unit ${nextSub.units[0].unitNumber}: ${nextSub.units[0].title}\nTopics: ${nextSub.units[0].topics.join(", ")}\n\n${nextSub.units[0].sampleNotes}`
                );
              }
            }}
            className="w-full sm:w-64 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--fg)] outline-none focus:border-indigo-500"
          >
            {SUBJECTS.map((s) => (
              <option key={s.slug} value={s.slug}>
                Sem {s.semester} · {s.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Fit-to-Screen Split Cockpit */}
      <div className="grid gap-5 lg:grid-cols-12 lg:h-[calc(100dvh-10.5rem)]">
        {/* Left Controls */}
        <div className="lg:col-span-5 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 flex flex-col justify-between overflow-y-auto space-y-4">
          <div className="space-y-4">
            {mode === "target-marks" && (
              <>
                <div>
                  <h2 className="text-base font-bold text-[var(--fg)]">Target Marks Strategist</h2>
                  <p className="text-xs text-[var(--fg-muted)]">
                    Prioritizes BVRIT units &amp; repeated PYQs for {selectedSubject.name}.
                  </p>
                </div>

                <div className="space-y-2 rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-4">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>Target Score</span>
                    <span className="font-mono text-emerald-600 dark:text-emerald-400">
                      {targetMarks} / {totalMarks} ({Math.round((targetMarks / totalMarks) * 100)}%)
                    </span>
                  </div>
                  <input
                    type="range"
                    min={18}
                    max={totalMarks}
                    value={targetMarks}
                    onChange={(e) => setTargetMarks(Number(e.target.value))}
                    className="w-full accent-emerald-600"
                  />
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {[
                      { label: "Pass (26/60)", val: 26, tot: 60 },
                      { label: "75% (45/60)", val: 45, tot: 60 },
                      { label: "Topper (56/60)", val: 56, tot: 60 },
                      { label: "Mid (32/40)", val: 32, tot: 40 },
                    ].map((preset) => (
                      <button
                        key={preset.label}
                        onClick={() => {
                          setTotalMarks(preset.tot);
                          setTargetMarks(preset.val);
                        }}
                        className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] font-semibold hover:bg-[var(--muted)]"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--fg-muted)]">
                      Days Left
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={daysLeft}
                      onChange={(e) => setDaysLeft(Math.max(1, Number(e.target.value)))}
                      className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-sm font-semibold outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--fg-muted)]">
                      Hours / Day
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={14}
                      value={hoursPerDay}
                      onChange={(e) => setHoursPerDay(Math.max(1, Number(e.target.value)))}
                      className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-sm font-semibold outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[var(--fg-muted)]">
                    Current Preparation Level
                  </label>
                  <div className="mt-1.5 grid grid-cols-3 gap-2">
                    {[
                      { id: "zero", label: "From Zero" },
                      { id: "basics", label: "Know Basics" },
                      { id: "revision", label: "Revision" },
                    ].map((lvl) => (
                      <button
                        key={lvl.id}
                        onClick={() => setCurrentLevel(lvl.id as "zero" | "basics" | "revision")}
                        className={`rounded-xl py-2 text-xs font-semibold transition ${
                          currentLevel === lvl.id
                            ? "bg-[var(--fg)] text-[var(--bg)]"
                            : "border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--fg-muted)]"
                        }`}
                      >
                        {lvl.label}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {mode === "summarize" && (
              <>
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-bold">AI Notes Summarizer</h2>
                    <p className="text-xs text-[var(--fg-muted)]">
                      Load a unit or paste/upload notes.
                    </p>
                  </div>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1.5 text-xs font-semibold hover:bg-[var(--muted)]">
                    <Upload className="h-3.5 w-3.5" /> .txt/.md
                    <input
                      type="file"
                      accept=".txt,.md,.csv"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {selectedSubject.units.map((u) => (
                    <button
                      key={u.unitNumber}
                      onClick={() => loadUnitNotes(u.unitNumber)}
                      className="rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1 text-[11px] font-semibold hover:bg-[var(--muted)]"
                    >
                      Unit {u.unitNumber}
                    </button>
                  ))}
                </div>

                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Paste your lecture notes or syllabus points here..."
                  className="h-44 w-full resize-none rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-3.5 text-xs sm:text-sm outline-none focus:border-indigo-500"
                />

                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "exam", label: "Exam Ready" },
                    { id: "crash", label: "5-Min Sheet" },
                    { id: "flashcards", label: "Flashcards" },
                  ].map((fmt) => (
                    <button
                      key={fmt.id}
                      onClick={() => setDetailLevel(fmt.id as "exam" | "crash" | "flashcards")}
                      className={`rounded-xl py-2 text-xs font-semibold transition ${
                        detailLevel === fmt.id
                          ? "bg-[var(--fg)] text-[var(--bg)]"
                          : "border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--fg-muted)]"
                      }`}
                    >
                      {fmt.label}
                    </button>
                  ))}
                </div>
              </>
            )}

            {mode === "quiz" && (
              <>
                <div>
                  <h2 className="text-base font-bold">PYQ Solver &amp; Mock Generator</h2>
                  <p className="text-xs text-[var(--fg-muted)]">
                    Solve any past question or generate a mini BVRIT mock test.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setQuizType("mock")}
                    className={`rounded-xl py-2 text-xs font-semibold transition ${
                      quizType === "mock"
                        ? "bg-[var(--fg)] text-[var(--bg)]"
                        : "border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--fg-muted)]"
                    }`}
                  >
                    Generate Mock Paper
                  </button>
                  <button
                    onClick={() => setQuizType("solve")}
                    className={`rounded-xl py-2 text-xs font-semibold transition ${
                      quizType === "solve"
                        ? "bg-[var(--fg)] text-[var(--bg)]"
                        : "border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--fg-muted)]"
                    }`}
                  >
                    Solve Specific PYQ
                  </button>
                </div>

                {quizType === "solve" && (
                  <div className="space-y-2">
                    <textarea
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                      placeholder="Paste any 10-mark or 2-mark exam question..."
                      className="h-28 w-full resize-none rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-3 text-xs sm:text-sm outline-none focus:border-amber-500"
                    />
                    {selectedSubject.pyqs.length > 0 && (
                      <div className="space-y-1">
                        <span className="text-[11px] font-bold text-[var(--fg-muted)]">
                          Seeded PYQs:
                        </span>
                        {selectedSubject.pyqs.slice(0, 2).map((p) => (
                          <button
                            key={p.id}
                            onClick={() => setQuestion(p.question)}
                            className="block w-full truncate rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1.5 text-left text-xs hover:bg-[var(--muted)]"
                          >
                            {p.question}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>

          <div className="space-y-2 pt-2">
            <button
              onClick={runAction}
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 transition hover:bg-indigo-700 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Generating...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  {mode === "target-marks"
                    ? "Build Target-Marks Plan"
                    : mode === "summarize"
                    ? "Summarize Notes"
                    : quizType === "solve"
                    ? "Solve Step-by-Step"
                    : "Generate Mock Paper"}
                </>
              )}
            </button>
            {error && (
              <p className="rounded-xl bg-rose-500/10 p-2.5 text-xs font-medium text-rose-600">
                {error}
              </p>
            )}
          </div>
        </div>

        {/* Right Output Panel (Scrollable inside viewport) */}
        <div className="lg:col-span-7 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7 flex flex-col overflow-hidden">
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-3.5 shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-[var(--fg)]">AI Study Guide</span>
              {aiMode && (
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    aiMode === "gemini"
                      ? "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400"
                      : "bg-amber-500/15 text-amber-700 dark:text-amber-400"
                  }`}
                >
                  {aiMode === "gemini" ? "Gemini 2.5 Flash Live" : "Demo Mode"}
                </span>
              )}
            </div>
            {output && (
              <button
                onClick={copyOutput}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-3 py-1 text-xs font-semibold hover:bg-[var(--muted)]"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copied ? "Copied" : "Copy"}
              </button>
            )}
          </div>

          <div className="mt-4 flex-1 overflow-y-auto pr-1">
            {!output && !loading && (
              <div className="flex h-full min-h-[240px] flex-col items-center justify-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 mb-3">
                  <Sparkles className="h-6 w-6" />
                </div>
                <p className="text-sm font-bold text-[var(--fg)]">Ready when you are.</p>
                <p className="mt-1 max-w-sm text-xs text-[var(--fg-muted)]">
                  Pick your target marks or paste notes on the left, then click generate to view
                  your structured BVRIT study guide here.
                </p>
              </div>
            )}

            {output && <RichMarkdown content={output} />}
          </div>
        </div>
      </div>
    </div>
  );
}
