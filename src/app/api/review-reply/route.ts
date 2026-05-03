import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { review, businessName, services } = await req.json();

    if (!process.env.OPENAI_API_KEY) {
      // Mock response if no API key
      return NextResponse.json({
        reply: `Hi there! Thank you so much for the 5-star review of ${businessName}. We take great pride in our ${services[0] || "services"} and we're thrilled you had a great experience!`,
      });
    }

    const response = await openai.chat.completions.create({
      model: "gpt-4-turbo",
      messages: [
        {
          role: "system",
          content: `You are a professional local business owner for ${businessName}. Your goal is to respond to customer reviews in a way that builds trust, shows personality, and includes relevant local SEO keywords related to ${services.join(", ")}. Keep it concise and professional.`,
        },
        {
          role: "user",
          content: `Write a reply to this review: "${review}"`,
        },
      ],
    });

    return NextResponse.json({
      reply: response.choices[0].message.content,
    });
  } catch (error) {
    console.error("AI Error:", error);
    return NextResponse.json({ error: "Failed to generate reply" }, { status: 500 });
  }
}
