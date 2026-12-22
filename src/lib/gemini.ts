import { GoogleGenAI } from "@google/genai";

export async function generateWithGemini(prompt: string): Promise<{
  text: string | null;
  mode: "gemini" | "demo";
}> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return { text: null, mode: "demo" };
  }

  const ai = new GoogleGenAI({ apiKey });
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  return {
    text: response.text ?? "",
    mode: "gemini",
  };
}
