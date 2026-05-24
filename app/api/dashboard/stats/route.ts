import { NextResponse } from "next/server"

import {
  buildDashboardPayload,
  getUserContentData,
} from "@/lib/contentforge-data"
import { createClient } from "@/lib/supabase/server"

export async function GET() {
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

    return NextResponse.json(
      buildDashboardPayload(content, backendStatus),
    )
  } catch (error) {
    console.error("Dashboard API error:", JSON.stringify(error, null, 2), error instanceof Error ? error.stack : "");
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}