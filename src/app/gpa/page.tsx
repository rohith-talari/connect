"use client";

import { useState } from "react";
import { Calculator, Plus, Trash2 } from "lucide-react";

const GRADE_POINTS: Record<string, number> = {
  O: 10,
  "A+": 9,
  A: 8,
  "B+": 7,
  B: 6,
  C: 5,
  F: 0,
};

interface CourseRow {
  id: number;
  name: string;
  credits: number;
  grade: string;
}

export default function GpaPage() {
  const [rows, setRows] = useState<CourseRow[]>([
    { id: 1, name: "Data Structures", credits: 4, grade: "A+" },
    { id: 2, name: "Discrete Mathematics", credits: 3, grade: "A" },
    { id: 3, name: "Digital Logic Design", credits: 3, grade: "O" },
    { id: 4, name: "DS Lab", credits: 1.5, grade: "O" },
  ]);

  const [quickCredits, setQuickCredits] = useState("4, 3, 3, 1.5");
  const [quickGrades, setQuickGrades] = useState("9, 8, 10, 10");

  const totalCredits = rows.reduce((acc, r) => acc + (Number(r.credits) || 0), 0);
  const weightedSum = rows.reduce(
    (acc, r) => acc + (Number(r.credits) || 0) * (GRADE_POINTS[r.grade] ?? 0),
    0
  );
  const sgpa = totalCredits > 0 ? (weightedSum / totalCredits).toFixed(2) : "0.00";

  const qCredArr = quickCredits.split(",").map((x) => parseFloat(x.trim())).filter((n) => !isNaN(n));
  const qGradArr = quickGrades.split(",").map((x) => {
    const t = x.trim().toUpperCase();
    return t in GRADE_POINTS ? GRADE_POINTS[t] : parseFloat(t);
  });
  let quickSgpa = "—";
  if (qCredArr.length > 0 && qCredArr.length === qGradArr.length && qGradArr.every((g) => !isNaN(g))) {
    const cSum = qCredArr.reduce((a, b) => a + b, 0);
    const wSum = qCredArr.reduce((a, c, i) => a + c * qGradArr[i], 0);
    if (cSum > 0) quickSgpa = (wSum / cSum).toFixed(2);
  }

  const addRow = () => {
    setRows((prev) => [
      ...prev,
      { id: Date.now(), name: `Subject ${prev.length + 1}`, credits: 3, grade: "A" },
    ]);
  };

  const removeRow = (id: number) => {
    setRows((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 rounded-full bg-violet-500/20 px-3 py-1 text-xs font-semibold text-violet-300">
          <Calculator className="h-3.5 w-3.5" /> GradeTrack · BVRIT 10-Point Scale
        </div>
        <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">SGPA &amp; Grade Planner</h1>
        <p className="mt-1 text-sm text-white/75">
          O = 10, A+ = 9, A = 8, B+ = 7, B = 6, C = 5, F = 0.
        </p>
      </div>

      {/* Interactive Table */}
      <div className="rounded-3xl border border-white/15 bg-[#161c22]/85 p-6 sm:p-8 backdrop-blur-md space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-white/60">
              Calculated SGPA
            </p>
            <p className="text-4xl font-extrabold text-violet-400">{sgpa}</p>
          </div>
          <div className="text-right text-xs text-white/75">
            <p>Total Credits: <span className="font-bold text-white">{totalCredits}</span></p>
            <p>Approx %: <span className="font-bold text-white">{Math.max(0, (Number(sgpa) - 0.5) * 10).toFixed(1)}%</span></p>
          </div>
        </div>

        <div className="space-y-3">
          {rows.map((row) => (
            <div key={row.id} className="grid grid-cols-12 gap-2 sm:gap-3 items-center">
              <input
                type="text"
                value={row.name}
                onChange={(e) =>
                  setRows((prev) =>
                    prev.map((r) => (r.id === row.id ? { ...r, name: e.target.value } : r))
                  )
                }
                className="col-span-6 rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-sm text-white outline-none focus:border-violet-400"
              />
              <input
                type="number"
                step="0.5"
                min="0"
                max="10"
                value={row.credits}
                onChange={(e) =>
                  setRows((prev) =>
                    prev.map((r) =>
                      r.id === row.id ? { ...r, credits: parseFloat(e.target.value) || 0 } : r
                    )
                  )
                }
                className="col-span-2 rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-sm text-white outline-none focus:border-violet-400"
              />
              <select
                value={row.grade}
                onChange={(e) =>
                  setRows((prev) =>
                    prev.map((r) => (r.id === row.id ? { ...r, grade: e.target.value } : r))
                  )
                }
                className="col-span-3 rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-sm font-semibold text-white outline-none focus:border-violet-400"
              >
                {Object.entries(GRADE_POINTS).map(([g, pts]) => (
                  <option key={g} value={g} className="bg-[#161c22]">
                    {g} ({pts})
                  </option>
                ))}
              </select>
              <button
                onClick={() => removeRow(row.id)}
                aria-label="Remove course"
                className="col-span-1 flex justify-center text-white/60 hover:text-rose-400"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={addRow}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20"
        >
          <Plus className="h-3.5 w-3.5" /> Add Subject
        </button>
      </div>

      {/* Quick Comma-Separated Mode */}
      <div className="rounded-3xl border border-white/15 bg-[#161c22]/85 p-6 sm:p-8 backdrop-blur-md space-y-4">
        <h2 className="text-lg font-bold">Quick Comma-Separated Calculator</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-white/75">
              Course credits, separated by commas
            </label>
            <input
              type="text"
              value={quickCredits}
              onChange={(e) => setQuickCredits(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/30 px-3.5 py-2.5 text-sm font-mono text-white outline-none focus:border-violet-400"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-white/75">
              Grades (O, A+, A or 10, 9, 8), separated by commas
            </label>
            <input
              type="text"
              value={quickGrades}
              onChange={(e) => setQuickGrades(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/30 px-3.5 py-2.5 text-sm font-mono text-white outline-none focus:border-violet-400"
            />
          </div>
        </div>
        <p className="text-sm font-semibold">
          Quick SGPA: <span className="text-violet-400 font-mono text-lg">{quickSgpa}</span>
        </p>
      </div>
    </div>
  );
}
