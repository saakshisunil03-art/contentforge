import { NextResponse } from "next/server"

import {
  CONTENT_TABLE_SETUP_MESSAGE,
  isMissingTableError,
} from "@/lib/contentforge-data"
import { createClient } from "@/lib/supabase/server"

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await context.params
    const body = (await request.json()) as {
      title?: string
      content?: string
      description?: string
      type?: string
      platform?: string
      status?: "draft" | "published" | "scheduled" | "archived"
      scheduled_for?: string | null
      reminder_at?: string | null
      views?: number
      likes?: number
      comments?: number
    }

    const updates: Record<string, unknown> = {
      updated_at: new Date().toISOString(),
    }

    if (typeof body.title === "string") updates.title = body.title.trim()
    if (typeof body.content === "string") updates.content = body.content
    if (typeof body.description === "string") updates.description = body.description
    if (typeof body.type === "string") updates.type = body.type
    if (typeof body.platform === "string") updates.platform = body.platform
    if (typeof body.status === "string") updates.status = body.status
    if (body.scheduled_for !== undefined) updates.scheduled_for = body.scheduled_for
    if (body.reminder_at !== undefined) updates.reminder_at = body.reminder_at
    if (typeof body.views === "number") updates.views = body.views
    if (typeof body.likes === "number") updates.likes = body.likes
    if (typeof body.comments === "number") updates.comments = body.comments

    if (body.status === "published") {
      updates.published_at = new Date().toISOString()
      if (body.scheduled_for === undefined) {
        updates.scheduled_for = null
      }
    }

    const { data, error } = await supabase
      .from("content")
      .update(updates)
      .eq("id", id)
      .eq("user_id", user.id)
      .select("*")
      .single()

    if (error) {
      console.error("Content update error:", error)

      if (isMissingTableError(error)) {
        return NextResponse.json(
          { error: CONTENT_TABLE_SETUP_MESSAGE },
          { status: 503 },
        )
      }

      return NextResponse.json(
        { error: "Failed to update content" },
        { status: 500 },
      )
    }

    return NextResponse.json({ data })
  } catch (error: any) {
    console.error("Content update error:", error)
    return NextResponse.json(
      { 
        error: error.message || "Internal server error", 
        details: error.message || String(error) 
      },
      { status: 500 },
    )
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await context.params

    const { error } = await supabase
      .from("content")
      .delete()
      .eq("id", id)
      .eq("user_id", user.id)

    if (error) {
      console.error("Content delete error:", error)

      if (isMissingTableError(error)) {
        return NextResponse.json(
          { error: CONTENT_TABLE_SETUP_MESSAGE },
          { status: 503 },
        )
      }

      return NextResponse.json(
        { error: "Failed to delete content" },
        { status: 500 },
      )
    }

    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error("Content delete error:", error)
    return NextResponse.json(
      { 
        error: error.message || "Internal server error", 
        details: error.message || String(error) 
      },
      { status: 500 },
    )
  }
}
