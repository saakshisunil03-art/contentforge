import { NextResponse } from "next/server"

import {
  buildPublisherPayload,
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
    const month = url.searchParams.get("month") ?? undefined
    const platformFilter = url.searchParams.get("platform")

    const { content, backendStatus } = await getUserContentData(supabase, user.id)
    const filteredContent = platformFilter
      ? content.filter((item) => item.platform === platformFilter)
      : content

    return NextResponse.json(
      buildPublisherPayload(filteredContent, backendStatus, month),
    )
  } catch (error) {
    console.error("Publisher API error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    )
  }
}
