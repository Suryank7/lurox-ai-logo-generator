import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { prompt } = await req.json();
    
    console.log("=== AI Design Ideas Request ===");
    console.log("Prompt:", prompt);

    // Generate design ideas based on the prompt
    // Since we don't have AI API configured, we'll return predefined creative ideas
    const ideas = [
      "Modern & Minimalist",
      "Bold & Vibrant",
      "Elegant & Professional",
      "Playful & Creative",
      "Tech & Futuristic",
      "Classic & Timeless",
      "Organic & Natural",
      "Geometric & Abstract"
    ];

    return NextResponse.json({
      ideas: ideas,
      prompt: prompt,
    });
  } catch (e) {
    console.error("Error in POST:", e);
    return NextResponse.json(
      { error: e.message || "Unknown error" },
      { status: 500 }
    );
  }
}
