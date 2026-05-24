import { NextResponse } from "next/server"

import {
  CONTENT_TABLE_SETUP_MESSAGE,
  getUserContentData,
  isMissingTableError,
} from "@/lib/contentforge-data"
import { createClient } from "@/lib/supabase/server"

function inferTitle(input: {
  title?: string
  prompt?: string
  content?: string
}) {
  if (input.title?.trim()) return input.title.trim()
  if (input.prompt?.trim()) return input.prompt.trim()

  const firstLine = input.content
    ?.split("\n")
    .map((line) => line.trim())
    .find(Boolean)

  return firstLine?.replace(/^#+\s*/, "").trim() || "Untitled content"
}

export async function GET(request: Request) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { content, backendStatus } = await getUserContentData(supabase, user.id)
    const url = new URL(request.url)
    const status = url.searchParams.get("status")
    const platform = url.searchParams.get("platform")

    const filteredContent = content.filter((item) => {
      if (status && item.status !== status) return false
      if (platform && item.platform !== platform) return false
      return true
    })

    return NextResponse.json({ content: filteredContent, backendStatus })
  } catch (error: any) {
    console.error("Content fetch error:", error)
    return NextResponse.json(
      { 
        error: error.message || "Internal server error", 
        details: error.message || String(error) 
      },
      { status: 500 },
    )
  }
}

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
      title?: string
      prompt?: string
      type?: string
      content?: string
      description?: string
      platform?: string
      status?: "draft" | "published" | "scheduled" | "archived"
      scheduled_for?: string | null
      reminder_at?: string | null
      views?: number
      likes?: number
      comments?: number
    }

    const title = inferTitle(body)

    if (!title) {
      return NextResponse.json(
        { error: "Title or prompt is required" },
        { status: 400 },
      )
    }

    const now = new Date().toISOString()
    const status =
      body.status ?? (body.scheduled_for ? "scheduled" : "draft")

    const insertPayload = {
      user_id: user.id,
      title,
      type: body.type || "Content",
      content: body.content || "",
      description: body.description || "",
      platform: body.platform || "Website",
      status,
      scheduled_for: body.scheduled_for ?? null,
      reminder_at: body.reminder_at ?? null,
      published_at: status === "published" ? now : null,
      views: Number(body.views ?? 0),
      likes: Number(body.likes ?? 0),
      comments: Number(body.comments ?? 0),
      created_at: now,
      updated_at: now,
    }

    const { data, error } = await supabase
      .from("content")
      .insert(insertPayload)
      .select("*")
      .single()

    if (error) {
      console.error("Content creation error:", error)

      if (isMissingTableError(error)) {
        return NextResponse.json(
          { error: CONTENT_TABLE_SETUP_MESSAGE },
          { status: 503 },
        )
      }

      return NextResponse.json(
        { error: "Failed to create content" },
        { status: 500 },
      )
    }

    const { content, backendStatus } = await getUserContentData(supabase, user.id)

    return NextResponse.json({
      data,
      content,
      backendStatus,
    })
  } catch (error: any) {
    console.error("Content creation error:", error)
    return NextResponse.json(
      { 
        error: error.message || "Internal server error", 
        details: error.message || String(error) 
      },
      { status: 500 },
    )
  }
}
