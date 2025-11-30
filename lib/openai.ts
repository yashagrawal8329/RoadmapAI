import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function callOpenAI(prompt: string): Promise<string> {
  const key = process.env.OPENAI_API_KEY;
  if (!key) throw new Error("OPENAI_API_KEY is required");

  const model = process.env.OPENAI_MODEL || "gpt-4-turbo";

  try {
    const completion = await openai.chat.completions.create({
      model,
      messages: [
        {
          role: "system",
          content: "You are an expert full-stack developer, learning mentor, and career coach specializing in personalized learning roadmaps."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 2500,
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error("No content in OpenAI response");
    }

    return content;
  } catch (error) {
    const err = error as Record<string, unknown>;
    if (err.status === 429) {
      throw new Error("OpenAI rate limit exceeded. Please try again later.");
    }
    if (err.status === 401) {
      throw new Error("Invalid OpenAI API key");
    }
    throw new Error(`OpenAI API error: ${err.message || "Unknown error"}`);
  }
}

export default openai;