import { NextResponse } from "next/server";
import { getSubjectBySlug } from "@/data/bvrit-data";
import { generateWithGemini } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    const {
      subjectSlug,
      customSubject,
      targetMarks = 45,
      totalMarks = 60,
      daysLeft = 4,
      hoursPerDay = 3,
      currentLevel = "basics",
    } = await req.json();

    const subject = subjectSlug ? getSubjectBySlug(subjectSlug) : undefined;
    const subjectLabel = subject ? `${subject.name} (${subject.code})` : customSubject || "Engineering Subject";

    const unitContext = subject
      ? subject.units
          .map(
            (u) =>
              `Unit ${u.unitNumber}: ${u.title} | PYQ Frequency: ${u.pyqFrequency} | Expected Marks: ~${u.expectedMarks} | Topics: ${u.topics.join(", ")}`
          )
          .join("\n")
      : "Standard 5-unit B.Tech syllabus (12 marks per unit: 2M short + 10M long with internal choice).";

    const pyqContext = subject && subject.pyqs.length > 0
      ? subject.pyqs
          .map((p) => `- [Unit ${p.unit}, ${p.marks}M, ${p.frequencyTag}] ${p.question}`)
          .join("\n")
      : "No seeded PYQs provided.";

    const prompt = `You are an academic strategist for BVRIT engineering students.
Create a realistic, high-ROI "What to Study to Get Target Marks" plan.

Subject: ${subjectLabel}
Target Score: ${targetMarks} out of ${totalMarks}
Days Left: ${daysLeft} days (${hoursPerDay} hrs/day = ${daysLeft * hoursPerDay} total hours)
Current Preparation Level: ${currentLevel}

Syllabus & Weightage:
${unitContext}

Repeated PYQs:
${pyqContext}

Output clearly in Markdown with:
1. **Strategy Verdict**: Is ${targetMarks}/${totalMarks} achievable in ${daysLeft * hoursPerDay} hours? How many units must be mastered vs selectively covered?
2. **Priority Tier List**:
   - **Tier 1 (Must-Do — Guaranteed Marks)**
   - **Tier 2 (High ROI — Push to Target)**
   - **Tier 3 (Skip / Skim if short on time)**
3. **Day-by-Day Action Plan** (${daysLeft} days) with specific topics and PYQs to practice.
4. **Exam Hall Strategy** (Part-A vs Part-B time allocation).`;

    const result = await generateWithGemini(prompt);

    if (result.mode === "gemini" && result.text) {
      return NextResponse.json({ plan: result.text, mode: "gemini" });
    }

    // Deterministic fallback
    const totalHours = Number(daysLeft) * Number(hoursPerDay);
    const pct = Math.round((Number(targetMarks) / Number(totalMarks)) * 100);
    const unitsNeeded = pct >= 85 ? 5 : pct >= 65 ? 4 : 3;

    const sortedUnits = subject
      ? [...subject.units].sort((a, b) => {
          const score = (f: string) => (f === "high" ? 3 : f === "medium" ? 2 : 1);
          return score(b.pyqFrequency) - score(a.pyqFrequency);
        })
      : [];

    const tier1 = sortedUnits.slice(0, Math.min(2, unitsNeeded));
    const tier2 = sortedUnits.slice(2, unitsNeeded);
    const tier3 = sortedUnits.slice(unitsNeeded);

    const demoPlan = `### Target Marks Roadmap: ${targetMarks}/${totalMarks} (${pct}%) in ${subjectLabel}

**1. Strategy Verdict**
- You have **${totalHours} study hours** across **${daysLeft} days**.
- To score **${targetMarks}/${totalMarks}**, you need solid mastery of **${unitsNeeded} out of 5 units** plus Part-A (1-mark) basics from the remaining units.

**2. Priority Tier List (Ranked by PYQ Frequency)**
- **Tier 1 — Must-Do (Core Foundation & Repeated 10-Markers):**
${tier1.length ? tier1.map((u) => `  - **Unit ${u.unitNumber}: ${u.title}** (~${u.expectedMarks}M) — Focus on: ${u.topics.slice(0, 3).join(", ")}`).join("\n") : "  - Focus on the 2 highest-weightage units with solved numericals/diagrams."}
- **Tier 2 — High-ROI (To Hit ${targetMarks}+ Marks):**
${tier2.length ? tier2.map((u) => `  - **Unit ${u.unitNumber}: ${u.title}** (~${u.expectedMarks}M) — Focus on: ${u.topics.slice(0, 3).join(", ")}`).join("\n") : "  - Cover 2 additional units' most repeated 10M questions."}
${tier3.length ? `- **Tier 3 — Skim for 1–2 Mark Questions Only:**\n${tier3.map((u) => `  - **Unit ${u.unitNumber}: ${u.title}** — Memorize key definitions only.`).join("\n")}` : ""}

**3. Most Repeated PYQs to Practice First**
${subject && subject.pyqs.length ? subject.pyqs.map((p) => `- **[Unit ${p.unit} · ${p.frequencyTag}]** ${p.question}`).join("\n") : "- Solve the last 3 years' End-Sem Part-B questions for your Tier 1 & Tier 2 units."}

**4. Exam Hall Time Split (3 Hours)**
- **First 25 mins**: Finish Part-A (10 × 1M). Attempt every question.
- **Next 140 mins**: Spend ~28 mins per 10M Part-B question. Always draw a neat block diagram/flowchart for +2 presentation marks.

> *Demo mode active (no \`GEMINI_API_KEY\` found in \`.env.local\`). Add your Gemini API key for custom AI-tailored schedules.*`;

    return NextResponse.json({ plan: demoPlan, mode: "demo" });
  } catch (err) {
    console.error("Target marks error:", err);
    return NextResponse.json(
      { error: "Failed to generate target marks plan." },
      { status: 500 }
    );
  }
}
