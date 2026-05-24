import { NextResponse } from "next/server"
import { GoogleGenerativeAI } from "@google/generative-ai"

import { createClient } from "@/lib/supabase/server"

// Initialize Gemini (we will use this if API key is provided)
const genAI = process.env.GEMINI_API_KEY ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY) : null

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = (await request.json()) as {
      prompt?: string
      type?: string
      tone?: string
      wordCount?: string
      mode?: "generate" | "improve"
      existingContent?: string
    }

    if (!body.prompt?.trim() && !body.existingContent?.trim()) {
      return NextResponse.json(
        { error: "A prompt or existing content is required" },
        { status: 400 },
      )
    }

    const apiKey = process.env.OPENROUTER_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        { error: "OPENROUTER_API_KEY is not configured in .env.local" },
        { status: 500 },
      )
    }

    let promptText = `You are an expert copywriter and content creator. You write highly engaging, professional content formatted in Markdown. Your task is to output ONLY the generated content, without any preamble or conversational filler.\n\n`

    if (body.mode === "improve" && body.existingContent) {
      promptText += `Please improve the following ${body.type || "content"}. Enhance the clarity, impact, and flow while adhering to the requested tone.\n\nAdditional instructions: ${body.prompt || "Make it better."}\nTone: ${body.tone || "professional"}\nTarget length: around ${body.wordCount || "500"} words.\n\nHere is the existing content to improve:\n\n${body.existingContent}`
    } else {
      promptText += `Please write a ${body.type || "blog post"} based on the following prompt:\n\n"${body.prompt}"\n\nTone: ${body.tone || "professional"}\nTarget length: around ${body.wordCount || "500"} words.\n\nMake sure the content is well-structured with Markdown headings, bullet points where appropriate, and a strong conclusion.`
    }

    // Call OpenRouter API
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "HTTP-Referer": "http://localhost:3000", // Optional, for OpenRouter rankings
        "X-Title": "ContentForge", // Optional
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "liquid/lfm-2.5-1.2b-instruct:free",
        messages: [
          {
            role: "user",
            content: promptText,
          },
        ],
        temperature: 0.7,
      }),
    })

    const result = await response.json()

    if (!response.ok) {
      console.error("OpenRouter API Error:", result)
      return NextResponse.json(
        { 
          error: result.error?.message || "OpenRouter API call failed",
          details: result
        },
        { status: response.status }
      )
    }

    const content = result.choices?.[0]?.message?.content || ""

    return NextResponse.json({ content })
  } catch (error: any) {
    console.error("Content generation error:", error)
    return NextResponse.json(
      { 
        error: error.message || "Internal server error",
        details: error.toString()
      },
      { status: 500 },
    )
  }
}
