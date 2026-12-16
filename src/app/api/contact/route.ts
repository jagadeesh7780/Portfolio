import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rateLimit";

export async function POST(req: NextRequest) {
  try {
    const forwardedFor = req.headers.get("x-forwarded-for");
    const ip = forwardedFor?.split(",")[0]?.trim() || "anonymous";
    const rl = checkRateLimit(`contact:${ip}`, 5, 60_000);

    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Too many messages sent. Please wait a minute." },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const message =
      typeof body?.message === "string" ? body.message.trim() : "";

    if (!name || name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { error: "Please enter your name (2–100 characters)." },
        { status: 400 }
      );
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk || email.length > 150) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!message || message.length < 10 || message.length > 2000) {
      return NextResponse.json(
        { error: "Please enter a message (10–2000 characters)." },
        { status: 400 }
      );
    }

    const webhook = process.env.CONTACT_WEBHOOK_URL;
    if (webhook) {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          source: "portfolio-contact",
          timestamp: new Date().toISOString(),
        }),
      });
      if (!res.ok) {
        return NextResponse.json(
          { error: "Could not deliver message via webhook. Please email directly." },
          { status: 502 }
        );
      }
      return NextResponse.json({ ok: true, mode: "webhook" });
    }

    return NextResponse.json({ ok: true, mode: "direct" });
  } catch {
    return NextResponse.json(
      { error: "Unexpected error processing your message." },
      { status: 500 }
    );
  }
}
