import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { businessName, category, city, services } = await req.json();

    if (!process.env.OPENAI_API_KEY) {
      // Mock response if no API key
      return NextResponse.json({
        post: `🚀 Need expert ${category} services in ${city}? 

At ${businessName}, we specialize in ${services.slice(0, 3).join(", ")} and more! Whether it's a small job or a major project, our team is ready to help you get the best results.

✅ Professional Service
✅ Local Experts
✅ Guaranteed Quality

Call us today or visit our website to book your appointment! 📞 #LocalBusiness #${city} #${category.replace(/\s+/g, '')}`,
      });
    }

    const response = await openai.chat.completions.create({
      model: "gpt-4-turbo",
      messages: [
        {
          role: "system",
          content: `You are a local SEO expert for ${businessName}, a ${category} in ${city}. Your goal is to write a highly engaging "What's New" post for Google Business Profile. Use relevant local keywords like ${city}, ${category}, and ${services.join(", ")}. Include a call to action and use emojis to make it stand out. Keep it under 1500 characters.`,
        },
        {
          role: "user",
          content: `Write a weekly update post for my business.`,
        },
      ],
    });

    return NextResponse.json({
      post: response.choices[0].message.content,
    });
  } catch (error) {
    console.error("AI Error:", error);
    return NextResponse.json({ error: "Failed to generate post" }, { status: 500 });
  }
}
