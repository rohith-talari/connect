import { NextResponse } from "next/server";
import { getSubjectBySlug } from "@/data/bvrit-data";
import { generateWithGemini } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    const { subjectSlug, mode = "mock", question = "" } = await req.json();
    const subject = subjectSlug ? getSubjectBySlug(subjectSlug) : undefined;
    const subjectLabel = subject ? `${subject.name} (${subject.code})` : "Engineering Subject";

    const prompt =
      mode === "solve" && question
        ? `You are a BVRIT professor. Solve this university exam question step-by-step for full 10-mark credit, including key definitions, steps/derivation, and a final summary box:\n\nSubject: ${subjectLabel}\nQuestion: ${question}`
        : `Generate a mini BVRIT End-Sem practice paper for ${subjectLabel} with:
- Part A: 5 short questions (1 mark each) with brief answers
- Part B: 2 long questions (10 marks each) from high-yield units with marking rubric & key solution steps.
${subject ? `Base it on these units: ${subject.units.map((u) => u.title).join(", ")}.` : ""}`;

    const result = await generateWithGemini(prompt);

    if (result.mode === "gemini" && result.text) {
      return NextResponse.json({ output: result.text, mode: "gemini" });
    }

    const demoOutput =
      mode === "solve" && question
        ? `### Step-by-Step 10-Mark Solution (${subjectLabel})

**Question:** ${question}

1. **Definition & Setup (2 Marks):** State the formal rule/theorem or algorithm objective clearly.
2. **Core Working / Steps (6 Marks):** Show each intermediate step, table, or diagram neatly labeled. Exam evaluators award step-marks even if final arithmetic has a slip.
3. **Final Answer & Complexity / Verification (2 Marks):** Box the final result and state time/space complexity or boundary conditions.

> *Demo mode active (no \`GEMINI_API_KEY\` found in \`.env.local\`). Add your Gemini API key for full worked solutions.*`
        : `### Mini BVRIT Mock Paper — ${subjectLabel}

**Part A (5 × 1M = 5 Marks)**
1. Define the core principle of ${subject?.units[0]?.title || "Unit 1"}.
2. State one key advantage and one limitation of ${subject?.units[1]?.topics[0] || "the primary method in Unit 2"}.
3. Write the time complexity / governing formula for ${subject?.units[2]?.topics[0] || "Unit 3"}.

**Part B (2 × 10M = 20 Marks)**
1. *(Unit ${subject?.units[0]?.unitNumber || 1})* Explain ${subject?.units[0]?.topics[0] || "core concept"} with a neat diagram and step-by-step example.
2. *(Unit ${subject?.units[1]?.unitNumber || 2})* ${subject?.pyqs[0]?.question || "Solve a standard numerical/derivation from Unit 2."}

> *Demo mode active (no \`GEMINI_API_KEY\` found in \`.env.local\`). Add your Gemini API key for live AI-generated mock papers & answer keys.*`;

    return NextResponse.json({ output: demoOutput, mode: "demo" });
  } catch (err) {
    console.error("Quiz/Solver error:", err);
    return NextResponse.json(
      { error: "Failed to generate AI response." },
      { status: 500 }
    );
  }
}
