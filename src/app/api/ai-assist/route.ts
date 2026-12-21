import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { topic, type, currentText } = (await request.json()) as {
      topic: string;
      type: "hero" | "sector" | "product" | "insight";
      currentText?: string;
    };

    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      try {
        const prompt = `Write concise, executive luxury corporate copy for NN Group (Noor Ala Noor Global Trading & Tourism, operating across UAE, GCC, India, Malaysia). Content type: ${type}. Topic: ${topic}. ${
          currentText ? `Refine this draft: ${currentText}` : ""
        } Return plain text only (2-3 crisp sentences, no markdown).`;

        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
            }),
          }
        );
        if (res.ok) {
          const json = await res.json();
          const generated =
            json?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          if (generated) {
            return NextResponse.json({ ok: true, text: generated, provider: "gemini" });
          }
        }
      } catch (err) {
        console.error("Gemini AI assist fallback:", err);
      }
    }

    // Polished executive fallback templates when no external LLM key is configured
    const fallbacks: Record<string, string> = {
      hero: `End-to-end corporate formation, global travel & visa concierge, e-commerce engineering, and cross-border trading across the GCC, India, and Southeast Asia — tailored for ambitious founders and enterprises.`,
      sector: `NN Group delivers turnkey ${topic || "multi-sector"} solutions backed by regional licensing specialists, transparent pricing, and dedicated account teams across Dubai, Riyadh, Doha, and Kerala.`,
      product: `Curated by Noor Ala Noor Global Trading, ${topic || "this flagship offering"} combines heritage craftsmanship with export-grade quality control for discerning retail and corporate buyers across the GCC and India.`,
      insight: `Expanding across GCC and South Asian corridors requires clear regulatory insight and agile execution. In this briefing on ${topic || "global business growth"}, NN Group's advisory team breaks down licensing timelines, cost structures, and practical next steps for 2026.`,
    };

    return NextResponse.json({
      ok: true,
      text: fallbacks[type] || fallbacks.sector,
      provider: "smart-template",
    });
  } catch (error) {
    console.error("POST /api/ai-assist failed:", error);
    return NextResponse.json({ error: "AI assistant error" }, { status: 500 });
  }
}
