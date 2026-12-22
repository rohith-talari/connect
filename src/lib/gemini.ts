import { GoogleGenAI } from "@google/genai";

const MODEL_CANDIDATES = [
  "gemini-3.5-flash-lite",
  "gemini-2.5-flash-lite",
  "gemini-2.5-flash",
];

export async function generateWithGemini(prompt: string): Promise<{
  text: string | null;
  mode: "gemini" | "demo";
}> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return { text: null, mode: "demo" };
  }

  const ai = new GoogleGenAI({ apiKey });

  for (const model of MODEL_CANDIDATES) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: prompt,
      });
      if (response.text) {
        return {
          text: response.text,
          mode: "gemini",
        };
      }
    } catch (err) {
      console.warn(`Gemini model ${model} failed:`, err);
    }
  }

  return { text: null, mode: "demo" };
}
