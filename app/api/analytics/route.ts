import { NextResponse } from "next/server"

import {
  buildAnalyticsPayload,
  getUserContentData,
} from "@/lib/contentforge-data"
import { createClient } from "@/lib/supabase/server"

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

    const url = new URL(request.url)
    const parsedRange = Number(url.searchParams.get("range") ?? 30)
    const range = [7, 30, 90, 365].includes(parsedRange) ? parsedRange : 30
    const { content, backendStatus } = await getUserContentData(supabase, user.id)

    return NextResponse.json(
      buildAnalyticsPayload(content, backendStatus, range),
    )
  } catch (error) {
    console.error("Analytics API error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    )
  }
}
