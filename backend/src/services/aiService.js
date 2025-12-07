import OpenAI from "openai";
import dotenv from "dotenv";
dotenv.config();

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

function buildPrompt({ title, bullets, description }) {
  return `You are an expert Amazon listing optimizer.
Input:
Title: ${title}
Bullets: ${Array.isArray(bullets) ? bullets.join(" || ") : bullets}
Description: ${description}

Output as JSON with keys: title, bullets (array of 5), description, keywords (array of 3-5). Be concise.`;
}

export async function optimizeListing({ title, bullets, description }) {
  const prompt = buildPrompt({ title, bullets, description });

  const resp = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    max_tokens: 700
  });

  const text = resp.choices?.[0]?.message?.content ?? "{}";

  try {
    const parsed = JSON.parse(text);
    return {
      title: parsed.title || "",
      bullets: parsed.bullets || [],
      description: parsed.description || "",
      keywords: parsed.keywords || []
    };
  } catch (e) {
    return {
      title: title,
      bullets: bullets,
      description: text,
      keywords: []
    };
  }
}
