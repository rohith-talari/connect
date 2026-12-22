import { NextResponse } from "next/server";
import { generateWithGemini } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    const { notes, subjectName, detailLevel } = await req.json();

    if (!notes || typeof notes !== "string" || notes.trim().length < 20) {
      return NextResponse.json(
        { error: "Please provide at least 20 characters of notes to summarize." },
        { status: 400 }
      );
    }

    const levelInstruction =
      detailLevel === "flashcards"
        ? "Format as Q&A flashcards (6-8 high-yield cards) for rapid recall."
        : detailLevel === "crash"
        ? "Format as an ultra-concise 5-minute last-night cheat sheet with bullet points and formulas only."
        : "Format as a structured BVRIT exam-ready summary with: 1) Core Summary, 2) Key Formulas / Syntax / Theorems, 3) Likely 1-2 Mark Short Questions, and 4) 10-Mark Long Answer Structure.";

    const prompt = `You are an expert engineering tutor for BVRIT (B V Raju Institute of Technology) students.
Subject: ${subjectName || "Engineering Subject"}
Task: Summarize the following lecture notes for university exam preparation.
${levelInstruction}

Notes:
"""
${notes.slice(0, 12000)}
"""`;

    const result = await generateWithGemini(prompt);

    if (result.mode === "gemini" && result.text) {
      return NextResponse.json({ summary: result.text, mode: "gemini" });
    }

    // Smart deterministic fallback when GEMINI_API_KEY is not set
    const sentences = notes
      .split(/(?<=[.!?])\s+/)
      .map((s: string) => s.trim())
      .filter((s: string) => s.length > 12);
    const topPoints = sentences.slice(0, 5);

    const demoSummary = `### Exam-Ready Summary (${subjectName || "Selected Notes"})

**1. Core Concepts**
${topPoints.map((p: string) => `- ${p}`).join("\n")}

**2. High-Yield Exam Focus**
- **Definitions & Laws**: Highlight exact conditions/assumptions from the first 2 sentences for 1–2 mark Part-A questions.
- **Step-by-Step Derivation / Algorithm**: Practice writing the labeled diagram or complexity/steps cleanly for Part-B 10-mark questions.

**3. Quick Revision Checklist**
- [ ] Can you state the main theorem/rule without looking?
- [ ] Can you solve 1 numerical or code trace from this unit?

> *Demo mode active (no \`GEMINI_API_KEY\` found in \`.env.local\`). Add your Gemini API key to unlock live AI summarization.*`;

    return NextResponse.json({ summary: demoSummary, mode: "demo" });
  } catch (err) {
    console.error("Summarize error:", err);
    return NextResponse.json(
      { error: "Failed to summarize notes." },
      { status: 500 }
    );
  }
}
