import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function callGemini(prompt: string): Promise<string> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("GEMINI_API_KEY is required");

  const model = "gemini-2.0-flash";

  try {
    const modelInstance = genAI.getGenerativeModel({ model });

    const result = await modelInstance.generateContent(prompt);
    const response = result.response;
    const content = response.text();

    if (!content || content.trim().length === 0) {
      throw new Error("No content in Gemini response");
    }

    return content;
  } catch (error) {
    const err = error as Record<string, unknown>;
    
    if (err.message && typeof err.message === 'string') {
      if (err.message.includes("429")) {
        throw new Error("Gemini rate limit exceeded. Please try again later.");
      }
      if (err.message.includes("401") || err.message.includes("API key")) {
        throw new Error("Invalid Gemini API key");
      }
    }
    
    throw new Error(`Gemini API error: ${err.message || "Unknown error"}`);
  }
}

export default genAI;
