import { NextRequest, NextResponse } from "next/server";
import { KNOWLEDGE_BASE } from "@/data/knowledgeBase";
import { checkRateLimit } from "@/lib/rateLimit";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export async function POST(req: NextRequest) {
  try {
    const forwardedFor = req.headers.get("x-forwarded-for");
    const ip = forwardedFor?.split(",")[0]?.trim() || "anonymous";

    const rl = checkRateLimit(`ask-ai:${ip}`, 12, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        {
          error: `Rate limit exceeded. Please wait ${rl.retryAfterSeconds}s before asking again.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(rl.retryAfterSeconds) },
        }
      );
    }

    const body = await req.json().catch(() => null);
    const messages: ChatMessage[] = Array.isArray(body?.messages)
      ? body.messages.slice(-8)
      : [];

    const latestUser = messages.filter((m) => m.role === "user").pop();
    if (!latestUser || typeof latestUser.content !== "string") {
      return NextResponse.json(
        { error: "Please provide a valid question." },
        { status: 400 }
      );
    }

    const question = latestUser.content.trim();
    if (!question || question.length > 600) {
      return NextResponse.json(
        { error: "Question must be between 1 and 600 characters." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "AI assistant is not configured yet (missing GROQ_API_KEY in server environment).",
        },
        { status: 503 }
      );
    }

    const model = process.env.GROQ_MODEL || "llama-3.1-8b-instant";

    const systemPrompt = `You are the portfolio AI assistant for Koduru Jagadeesh Babu, answering recruiter and hiring manager questions.

STRICT GROUNDING RULES:
1. Answer ONLY using the facts provided in the KNOWLEDGE BASE below (which contains his profile, resume notes, and GitHub project READMEs).
2. If the answer is not explicitly present in the KNOWLEDGE BASE, or if the section is marked [TODO], reply clearly with: "I don't know based on the available resume and project READMEs."
3. Never invent work experience, internships, GPAs, dates, metrics, or awards.
4. Keep answers concise, factual, and helpful for recruiters (2-5 sentences or crisp bullet points).

KNOWLEDGE BASE:
${KNOWLEDGE_BASE}`;

    const groqRes = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          temperature: 0.1,
          max_tokens: 450,
          messages: [
            { role: "system", content: systemPrompt },
            ...messages.map((m) => ({
              role: m.role === "assistant" ? "assistant" : "user",
              content: String(m.content).slice(0, 600),
            })),
          ],
        }),
      }
    );

    if (!groqRes.ok) {
      return NextResponse.json(
        { error: "Upstream AI service returned an error. Please try again." },
        { status: 502 }
      );
    }

    const data = await groqRes.json();
    const answer =
      data?.choices?.[0]?.message?.content?.trim() ||
      "I don't know based on the available resume and project READMEs.";

    return NextResponse.json({
      answer,
      remaining: rl.remaining,
    });
  } catch {
    return NextResponse.json(
      { error: "Unexpected server error while answering your question." },
      { status: 500 }
    );
  }
}
