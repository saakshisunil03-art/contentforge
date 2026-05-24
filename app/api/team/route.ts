import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET() {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Fetch team members joined with profiles to get names and avatars
    const { data: members, error } = await supabase
      .from("team_members")
      .select(`
        id,
        email,
        role,
        status,
        user_id,
        profiles:user_id (
          full_name,
          avatar_url
        )
      `)
      .order("created_at", { ascending: true })

    if (error) {
      console.error("Fetch members error:", error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    // --- Self-healing: Ensure current user is in team_members ---
    const isCurrentUserInTeam = members.some((m: any) => m.user_id === user.id)
    if (!isCurrentUserInTeam) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("full_name")
        .eq("id", user.id)
        .single()

      const { data: newMember, error: insertError } = await supabase
        .from("team_members")
        .insert({
          user_id: user.id,
          email: user.email,
          role: "Owner",
          status: "Active"
        })
        .select(`
          id,
          email,
          role,
          status,
          user_id,
          profiles:user_id (
            full_name,
            avatar_url
          )
        `)
        .single()

      if (!insertError && newMember) {
        members.push(newMember)
      }
    }
    // ---------------------------------------------------------

    // Format the response to match the UI expectations
    const formattedMembers = members.map((m: any) => ({
      id: m.id,
      name: m.profiles?.full_name || m.email.split("@")[0],
      email: m.email,
      role: m.role,
      status: m.status,
      avatar_url: m.profiles?.avatar_url,
      user_id: m.user_id
    }))

    return NextResponse.json({ members: formattedMembers })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { email, name, role } = await request.json()

    // Create a new team member record (Pending status)
    const { data, error } = await supabase
      .from("team_members")
      .insert({
        email,
        role,
        status: "Pending",
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    // Also record the invitation
    const { error: inviteError } = await supabase
      .from("invitations")
      .insert({
        invited_by: user.id,
        email,
        role,
        token: Math.random().toString(36).substring(2) + Date.now().toString(36)
      })

    if (inviteError) {
      console.error("Invite record error:", inviteError)
    }

    return NextResponse.json({ member: data })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
