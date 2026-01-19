
import { GoogleGenAI } from "@google/genai";

export const askTutor = async (question: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: question,
      config: {
        systemInstruction: "You are Lumina, a formal and professional academic AI tutor. Provide concise, accurate, and encouraging explanations suitable for university-level students. Use clear headings and bullet points where appropriate.",
        temperature: 0.7,
        maxOutputTokens: 500
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I apologize, but I am currently experiencing technical difficulties. Please try again in a moment.";
  }
};
