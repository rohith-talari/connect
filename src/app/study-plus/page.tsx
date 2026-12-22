"use client";

import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw, Timer, StickyNote } from "lucide-react";

const PRESETS = [
  { label: "Focus 25m", minutes: 25 },
  { label: "Deep 50m", minutes: 50 },
  { label: "Break 5m", minutes: 5 },
];

export default function StudyPlusPage() {
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("bvrit-quick-notes");
    if (saved) setNotes(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("bvrit-quick-notes", notes);
  }, [notes]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
          <Timer className="h-3.5 w-3.5" /> StudyHub
        </div>
        <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">Focus Timer &amp; Quick Notes</h1>
        <p className="mt-1 text-sm text-white/75">
          Lock in before exams. Your quick notes are automatically saved on this device.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Focus Timer */}
        <div className="rounded-3xl border border-white/15 bg-[#161c22]/85 p-7 backdrop-blur-md flex flex-col items-center justify-center text-center space-y-6">
          <div className="flex gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                onClick={() => {
                  setRunning(false);
                  setSecondsLeft(p.minutes * 60);
                }}
                className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white hover:bg-white/20"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="font-mono text-6xl font-extrabold tracking-tight text-white">
            {mins}:{secs}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setRunning((r) => !r)}
              className="inline-flex items-center gap-2 rounded-full bg-violet-600 px-6 py-3 text-sm font-semibold text-white hover:bg-violet-500"
            >
              {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {running ? "Pause" : "Start focus"}
            </button>
            <button
              onClick={() => {
                setRunning(false);
                setSecondsLeft(25 * 60);
              }}
              aria-label="Reset timer"
              className="rounded-full border border-white/20 p-3 text-white hover:bg-white/10"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Quick Notes */}
        <div className="rounded-3xl border border-white/15 bg-[#161c22]/85 p-7 backdrop-blur-md flex flex-col space-y-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-sm font-bold">
              <StickyNote className="h-4 w-4 text-amber-400" /> Quick Note Draft
            </span>
            <span className="text-[11px] font-medium text-emerald-400">
              Saved on this device
            </span>
          </div>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Jot down formulas, Cayley-Hamilton steps, or topics to revise tonight..."
            className="min-h-[240px] w-full flex-1 resize-none rounded-2xl border border-white/15 bg-black/30 p-4 text-sm text-white placeholder-white/40 outline-none focus:border-violet-400"
          />
        </div>
      </div>
    </div>
  );
}
