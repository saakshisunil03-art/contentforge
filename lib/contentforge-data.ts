type ContentStatus = "draft" | "published" | "scheduled" | "archived"

export interface BackendStatus {
  schemaReady: boolean
  message?: string
}

export interface UserProfileData {
  id: string
  email: string
  name: string
  avatarUrl: string | null
  createdAt?: string | null
}

export interface ContentRecord {
  id: string
  user_id: string
  title: string
  content: string
  description: string
  type: string
  platform: string
  status: ContentStatus
  scheduled_for: string | null
  reminder_at: string | null
  published_at: string | null
  views: number
  likes: number
  comments: number
  created_at: string
  updated_at: string
}

export interface DashboardMetric {
  label: string
  value: string
  change: string
  icon: "FileText" | "Eye" | "Heart" | "Calendar"
  trend: "up" | "down" | "neutral"
}

export interface DashboardContentItem {
  id: string
  title: string
  type: string
  status: ContentStatus
  engagement: string
  content?: string
  description?: string
  platform?: string
  scheduled_for?: string | null
}

export interface DashboardSuggestion {
  title: string
  description: string
}

export interface ScheduleItem {
  id: string
  title: string
  platform: string
  time: string
  scheduledAt: string
  scheduledFor: string
  reminderAt: string | null
  day: number
  status: ContentStatus
  description: string
  content: string
}

export interface DashboardPayload {
  stats: DashboardMetric[]
  recentContent: DashboardContentItem[]
  aiSuggestions: DashboardSuggestion[]
  upcomingSchedule: Array<Pick<ScheduleItem, "title" | "platform" | "time">>
  backendStatus: BackendStatus
}

export interface AnalyticsMetric {
  label: string
  value: string
  change: string
  trend: "up" | "down" | "neutral"
  icon: "Eye" | "Heart" | "FileText" | "Calendar"
}

export interface AnalyticsPoint {
  name: string
  views: number
  engagement: number
}

export interface PlatformSlice {
  name: string
  value: number
  color: string
}

export interface ContentPerformanceItem {
  name: string
  engagement: number
  views: number
}

export interface TopContentItem {
  id: string
  title: string
  views: string
  engagement: string
  platform: string
}

export interface AnalyticsInsight {
  type: "opportunity" | "warning" | "success"
  message: string
}

export interface AnalyticsPayload {
  overviewStats: AnalyticsMetric[]
  viewsData: AnalyticsPoint[]
  platformData: PlatformSlice[]
  contentPerformance: ContentPerformanceItem[]
  topContent: TopContentItem[]
  aiInsights: AnalyticsInsight[]
  backendStatus: BackendStatus
}

export interface PublisherPayload {
  currentMonth: string
  monthKey: string
  scheduledPosts: ScheduleItem[]
  queuedPosts: Array<Pick<ScheduleItem, "id" | "title" | "platform" | "scheduledFor" | "status">>
  platforms: string[]
  backendStatus: BackendStatus
}

export const CONTENT_TABLE_SETUP_MESSAGE =
  "Database schema needs update. Please run the latest lib/supabase/schema.sql in your Supabase SQL editor to add missing columns (description, reminder_at) or tables."

export const PROFILES_TABLE_SETUP_MESSAGE =
  "Profiles table is missing. Run lib/supabase/schema.sql in Supabase to enable saved profile data."

const PLATFORM_COLORS = [
  "#0A66C2",
  "#E4405F",
  "#1DA1F2",
  "#FF0000",
  "#10B981",
  "#F59E0B",
]

function formatCompactNumber(value: number) {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: value >= 1000 ? 1 : 0,
  }).format(value)
}

function formatPercent(value: number) {
  return `${value.toFixed(1)}%`
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(new Date(value))
}

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value))
}

function formatTime(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value))
}

function startOfDay(date: Date) {
  const value = new Date(date)
  value.setHours(0, 0, 0, 0)
  return value
}

function shiftDays(date: Date, days: number) {
  const value = new Date(date)
  value.setDate(value.getDate() + days)
  return value
}

function pluralize(count: number, singular: string, plural = `${singular}s`) {
  return `${count} ${count === 1 ? singular : plural}`
}

function sortNewestFirst(content: ContentRecord[]) {
  return [...content].sort((left, right) => {
    const leftDate = new Date(left.updated_at || left.created_at).getTime()
    const rightDate = new Date(right.updated_at || right.created_at).getTime()
    return rightDate - leftDate
  })
}

export function isMissingTableError(
  error: { code?: string; message?: string } | null,
) {
  if (!error) return false

  return (
    error.code === "42P01" ||
    error.code === "42703" ||
    error.code === "PGRST205" ||
    (typeof error.message === "string" &&
      (error.message.toLowerCase().includes("does not exist") ||
       error.message.toLowerCase().includes("could not find the table") ||
       error.message.toLowerCase().includes("column") ||
       error.message.toLowerCase().includes("reference")))
  )
}

function normalizeContentRow(row: Record<string, unknown>): ContentRecord {
  return {
    id: String(row.id ?? ""),
    user_id: String(row.user_id ?? ""),
    title: String(row.title ?? "Untitled content"),
    content: String(row.content ?? ""),
    description: String(row.description ?? ""),
    type: String(row.type ?? "Content"),
    platform: String(row.platform ?? "Website"),
    status: (row.status as ContentStatus) ?? "draft",
    scheduled_for:
      typeof row.scheduled_for === "string" ? row.scheduled_for : null,
    reminder_at:
      typeof row.reminder_at === "string" ? row.reminder_at : null,
    published_at: typeof row.published_at === "string" ? row.published_at : null,
    views: Number(row.views ?? 0),
    likes: Number(row.likes ?? 0),
    comments: Number(row.comments ?? 0),
    created_at:
      typeof row.created_at === "string"
        ? row.created_at
        : new Date().toISOString(),
    updated_at:
      typeof row.updated_at === "string"
        ? row.updated_at
        : typeof row.created_at === "string"
          ? row.created_at
          : new Date().toISOString(),
  }
}

function getUserName(user: {
  email?: string | null
  user_metadata?: Record<string, unknown>
}) {
  const metadataName =
    user.user_metadata?.full_name ??
    user.user_metadata?.name ??
    user.user_metadata?.username

  if (typeof metadataName === "string" && metadataName.trim()) {
    return metadataName.trim()
  }

  if (typeof user.email === "string" && user.email.includes("@")) {
    return user.email.split("@")[0]
  }

  return "User"
}

function buildBackendStatus(message?: string): BackendStatus {
  return message
    ? { schemaReady: false, message }
    : { schemaReady: true }
}

function getContentEngagementSummary(item: ContentRecord) {
  if (item.status === "published") {
    return `${formatCompactNumber(item.views)} views`
  }

  if (item.status === "scheduled" && item.scheduled_for) {
    return `Scheduled ${formatDateTime(item.scheduled_for)}`
  }

  return `Updated ${formatDate(item.updated_at)}`
}

function getScheduledPosts(content: ContentRecord[], monthKey?: string) {
  const scheduled = content
    .filter(
      (item) =>
        item.status === "scheduled" &&
        item.scheduled_for &&
        (!monthKey || item.scheduled_for.startsWith(monthKey)),
    )
    .sort((left, right) => {
      const leftTime = new Date(left.scheduled_for as string).getTime()
      const rightTime = new Date(right.scheduled_for as string).getTime()
      return leftTime - rightTime
    })

  return scheduled.map((item) => {
    const scheduledFor = item.scheduled_for as string
    const scheduledDate = new Date(scheduledFor)

    return {
      id: item.id,
      title: item.title,
      platform: item.platform || "Website",
      time: formatTime(scheduledFor),
      scheduledAt: scheduledFor,
      scheduledFor: formatDateTime(scheduledFor),
      reminderAt: item.reminder_at,
      day: scheduledDate.getDate(),
      status: item.status,
      description: item.description,
      content: item.content,
    }
  })
}

function getUpcomingCount(content: ContentRecord[], from: Date, to: Date) {
  return content.filter((item) => {
    if (item.status !== "scheduled" || !item.scheduled_for) return false
    const scheduledDate = new Date(item.scheduled_for)
    return scheduledDate >= from && scheduledDate < to
  }).length
}

function getRangeLabel(days: number) {
  if (days <= 7) return "7d"
  if (days <= 30) return "30d"
  if (days <= 90) return "90d"
  return `${days}d`
}

function buildAnalyticsInsights(content: ContentRecord[]) {
  const published = content.filter((item) => item.status === "published")
  const drafts = content.filter((item) => item.status === "draft")
  const scheduled = content.filter((item) => item.status === "scheduled")

  if (content.length === 0) {
    return [
      {
        type: "opportunity" as const,
        message: "Create your first piece of content to unlock performance insights.",
      },
    ]
  }

  const platformTotals = new Map<string, number>()
  for (const item of published) {
    platformTotals.set(
      item.platform,
      (platformTotals.get(item.platform) ?? 0) + item.views,
    )
  }

  const topPlatform = [...platformTotals.entries()].sort(
    (left, right) => right[1] - left[1],
  )[0]

  const insights: AnalyticsInsight[] = []

  if (topPlatform) {
    insights.push({
      type: "success",
      message: `${topPlatform[0]} is your top platform by reach right now.`,
    })
  }

  if (drafts.length > 0 && scheduled.length === 0) {
    insights.push({
      type: "opportunity",
      message: `You have ${pluralize(drafts.length, "draft")} ready to schedule.`,
    })
  }

  if (published.length === 0) {
    insights.push({
      type: "warning",
      message: "Nothing has been published yet, so view and engagement totals are still at zero.",
    })
  }

  return insights.slice(0, 3)
}

export async function getUserProfileData(
  supabase: {
    from: (table: string) => {
      select: (columns: string) => {
        eq: (column: string, value: string) => {
          maybeSingle: () => Promise<{ data: Record<string, unknown> | null; error: { code?: string; message?: string } | null }>
        }
      }
    }
  },
  user: {
    id: string
    email?: string | null
    created_at?: string | null
    user_metadata?: Record<string, unknown>
  },
) {
  const fallback: UserProfileData = {
    id: user.id,
    email: user.email ?? "",
    name: getUserName(user),
    avatarUrl:
      typeof user.user_metadata?.avatar_url === "string"
        ? user.user_metadata.avatar_url
        : typeof user.user_metadata?.picture === "string"
          ? user.user_metadata.picture
          : null,
    createdAt: user.created_at ?? null,
  }

  const { data, error } = await supabase
    .from("profiles")
    .select("full_name, avatar_url, created_at")
    .eq("id", user.id)
    .maybeSingle()

  if (error && !isMissingTableError(error)) {
    throw error
  }

  if (!data) {
    return {
      profile: fallback,
      backendStatus: buildBackendStatus(
        isMissingTableError(error)
          ? PROFILES_TABLE_SETUP_MESSAGE
          : undefined,
      ),
    }
  }

  return {
    profile: {
      ...fallback,
      name:
        typeof data.full_name === "string" && data.full_name.trim()
          ? data.full_name
          : fallback.name,
      avatarUrl:
        typeof data.avatar_url === "string" && data.avatar_url.trim()
          ? data.avatar_url
          : fallback.avatarUrl,
      createdAt:
        typeof data.created_at === "string" ? data.created_at : fallback.createdAt,
    },
    backendStatus: buildBackendStatus(),
  }
}

export async function getUserContentData(
  supabase: {
    from: (table: string) => {
      select: (columns: string) => {
        eq: (column: string, value: string) => {
          order: (
            column: string,
            options: { ascending: boolean },
          ) => Promise<{ data: Array<Record<string, unknown>> | null; error: { code?: string; message?: string } | null }>
        }
      }
    }
  },
  userId: string,
) {
  const { data, error } = await supabase
    .from("content")
    .select("*")
    .eq("user_id", userId)
    .order("updated_at", { ascending: false })

  if (error) {
    if (isMissingTableError(error)) {
      return {
        content: [] as ContentRecord[],
        backendStatus: buildBackendStatus(CONTENT_TABLE_SETUP_MESSAGE),
      }
    }

    throw error
  }

  return {
    content: (data ?? []).map(normalizeContentRow),
    backendStatus: buildBackendStatus(),
  }
}

export function buildDashboardPayload(
  content: ContentRecord[],
  backendStatus: BackendStatus,
): DashboardPayload {
  const now = new Date()
  const todayStart = startOfDay(now)
  const tomorrowStart = shiftDays(todayStart, 1)
  const nextWeekStart = shiftDays(todayStart, 7)

  const totalContent = content.length
  const drafts = content.filter((item) => item.status === "draft")
  const published = content.filter((item) => item.status === "published")
  const scheduled = content.filter((item) => item.status === "scheduled")
  const totalViews = published.reduce((sum, item) => sum + item.views, 0)
  const totalEngagement = published.reduce(
    (sum, item) => sum + item.likes + item.comments,
    0,
  )
  const engagementRate =
    totalViews > 0 ? (totalEngagement / totalViews) * 100 : 0
  const createdThisWeek = content.filter(
    (item) => new Date(item.created_at) >= shiftDays(todayStart, -6),
  ).length
  const scheduledToday = getUpcomingCount(content, todayStart, tomorrowStart)
  const scheduledThisWeek = getUpcomingCount(content, todayStart, nextWeekStart)

  const stats: DashboardMetric[] = [
    {
      label: "Total Content",
      value: totalContent.toString(),
      change:
        createdThisWeek > 0
          ? `${pluralize(createdThisWeek, "piece")} created this week`
          : "No new content this week",
      icon: "FileText",
      trend: createdThisWeek > 0 ? "up" : "neutral",
    },
    {
      label: "Total Views",
      value: formatCompactNumber(totalViews),
      change:
        totalViews > 0
          ? `${formatCompactNumber(totalViews)} views across published content`
          : "No published views yet",
      icon: "Eye",
      trend: totalViews > 0 ? "up" : "neutral",
    },
    {
      label: "Engagement Rate",
      value: formatPercent(engagementRate),
      change:
        totalEngagement > 0
          ? `${formatCompactNumber(totalEngagement)} total interactions`
          : "No engagement yet",
      icon: "Heart",
      trend: totalEngagement > 0 ? "up" : "neutral",
    },
    {
      label: "Scheduled Posts",
      value: scheduled.length.toString(),
      change:
        scheduledToday > 0
          ? `${pluralize(scheduledToday, "post")} scheduled today`
          : scheduledThisWeek > 0
            ? `${pluralize(scheduledThisWeek, "post")} due in the next 7 days`
            : "Nothing scheduled",
      icon: "Calendar",
      trend: scheduled.length > 0 ? "up" : drafts.length > 0 ? "neutral" : "down",
    },
  ]

  const recentContent = sortNewestFirst(content)
    .slice(0, 4)
    .map((item) => ({
      id: item.id,
      title: item.title,
      type: item.type,
      status: item.status,
      engagement: getContentEngagementSummary(item),
      content: item.content,
      description: item.description,
      platform: item.platform,
      scheduled_for: item.scheduled_for,
    }))

  const aiSuggestions: DashboardSuggestion[] = []

  if (content.length === 0) {
    aiSuggestions.push({
      title: "Create your first draft",
      description: "Start in Content Studio and save a draft to populate your dashboard.",
    })
  }

  if (drafts.length > 0) {
    aiSuggestions.push({
      title: "Turn drafts into scheduled posts",
      description: `You currently have ${pluralize(drafts.length, "draft")} that can be scheduled or published.`,
    })
  }

  if (scheduled.length === 0 && content.length > 0) {
    aiSuggestions.push({
      title: "Build a publishing queue",
      description: "Add scheduled dates so your calendar stays active throughout the week.",
    })
  }

  if (published.length > 0) {
    aiSuggestions.push({
      title: "Review top-performing content",
      description: "Use Analytics to compare which platforms and formats are driving the most views.",
    })
  }

  const upcomingSchedule = getScheduledPosts(content)
    .filter((item) => new Date(item.scheduledAt) >= todayStart)
    .slice(0, 4)
    .map((item) => ({
      title: item.title,
      platform: item.platform,
      time: item.time,
    }))

  return {
    stats,
    recentContent,
    aiSuggestions: aiSuggestions.slice(0, 3),
    upcomingSchedule,
    backendStatus,
  }
}

export function buildAnalyticsPayload(
  content: ContentRecord[],
  backendStatus: BackendStatus,
  rangeDays = 30,
): AnalyticsPayload {
  const now = startOfDay(new Date())
  const rangeStart = shiftDays(now, -(rangeDays - 1))
  const published = content.filter((item) => item.status === "published")
  const scheduled = content.filter((item) => item.status === "scheduled")
  const totalViews = published.reduce((sum, item) => sum + item.views, 0)
  const totalEngagement = published.reduce(
    (sum, item) => sum + item.likes + item.comments,
    0,
  )
  const engagementRate =
    totalViews > 0 ? (totalEngagement / totalViews) * 100 : 0

  const overviewStats: AnalyticsMetric[] = [
    {
      label: "Total Views",
      value: formatCompactNumber(totalViews),
      change: `Range ${getRangeLabel(rangeDays)}`,
      trend: totalViews > 0 ? "up" : "neutral",
      icon: "Eye",
    },
    {
      label: "Engagement",
      value: formatCompactNumber(totalEngagement),
      change:
        totalEngagement > 0
          ? `${formatPercent(engagementRate)} rate`
          : "No interactions yet",
      trend: totalEngagement > 0 ? "up" : "neutral",
      icon: "Heart",
    },
    {
      label: "Published",
      value: published.length.toString(),
      change:
        published.length > 0
          ? `${pluralize(published.length, "item")} live`
          : "Nothing published yet",
      trend: published.length > 0 ? "up" : "neutral",
      icon: "FileText",
    },
    {
      label: "Scheduled",
      value: scheduled.length.toString(),
      change:
        scheduled.length > 0
          ? `${pluralize(scheduled.length, "item")} queued`
          : "No scheduled posts",
      trend: scheduled.length > 0 ? "up" : "neutral",
      icon: "Calendar",
    },
  ]

  const timeline = new Map<string, { views: number; engagement: number }>()
  for (let index = 0; index < rangeDays; index += 1) {
    const date = shiftDays(rangeStart, index)
    const key = new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: rangeDays <= 30 ? "numeric" : undefined,
    }).format(date)
    timeline.set(key, { views: 0, engagement: 0 })
  }

  for (const item of published) {
    const sourceDate = startOfDay(new Date(item.published_at ?? item.created_at))
    if (sourceDate < rangeStart || sourceDate > now) continue

    const key = new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: rangeDays <= 30 ? "numeric" : undefined,
    }).format(sourceDate)
    const bucket = timeline.get(key)

    if (bucket) {
      bucket.views += item.views
      bucket.engagement += item.likes + item.comments
    }
  }

  const viewsData: AnalyticsPoint[] = [...timeline.entries()].map(
    ([name, values]) => ({
      name,
      views: values.views,
      engagement: values.engagement,
    }),
  )

  const platformTotals = new Map<string, number>()
  for (const item of published) {
    platformTotals.set(
      item.platform,
      (platformTotals.get(item.platform) ?? 0) + item.views,
    )
  }

  const platformEntries = [...platformTotals.entries()].sort(
    (left, right) => right[1] - left[1],
  )
  const platformData: PlatformSlice[] = platformEntries.map(
    ([name, value], index) => ({
      name,
      value,
      color: PLATFORM_COLORS[index % PLATFORM_COLORS.length],
    }),
  )

  const contentPerformance = [...new Map(content.map((item) => [item.type, item.type])).values()]
    .map((type) => {
      const typeItems = published.filter((item) => item.type === type)
      const typeViews = typeItems.reduce((sum, item) => sum + item.views, 0)
      const typeEngagement = typeItems.reduce(
        (sum, item) => sum + item.likes + item.comments,
        0,
      )
      const rate = typeViews > 0 ? (typeEngagement / typeViews) * 100 : 0

      return {
        name: type,
        engagement: Number(rate.toFixed(1)),
        views: typeViews,
      }
    })
    .sort((left, right) => right.views - left.views)
    .slice(0, 5)

  const topContent = [...published]
    .sort((left, right) => {
      const leftScore = left.views + left.likes + left.comments
      const rightScore = right.views + right.likes + right.comments
      return rightScore - leftScore
    })
    .slice(0, 5)
    .map((item) => {
      const itemEngagement =
        item.views > 0 ? ((item.likes + item.comments) / item.views) * 100 : 0

      return {
        id: item.id,
        title: item.title,
        views: formatCompactNumber(item.views),
        engagement: formatPercent(itemEngagement),
        platform: item.platform,
      }
    })

  return {
    overviewStats,
    viewsData,
    platformData,
    contentPerformance,
    topContent,
    aiInsights: buildAnalyticsInsights(content),
    backendStatus,
  }
}

export function buildPublisherPayload(
  content: ContentRecord[],
  backendStatus: BackendStatus,
  monthKey?: string,
): PublisherPayload {
  const selectedMonth = monthKey
    ? new Date(`${monthKey}-01T00:00:00`)
    : new Date(new Date().getFullYear(), new Date().getMonth(), 1)

  const normalizedMonthKey = `${selectedMonth.getFullYear()}-${String(
    selectedMonth.getMonth() + 1,
  ).padStart(2, "0")}`

  const scheduledPosts = getScheduledPosts(content, normalizedMonthKey)
  const queuedPosts = getScheduledPosts(content)
    .filter((item) => new Date(item.scheduledAt) >= new Date())
    .slice(0, 8)
    .map((item) => ({
      id: item.id,
      title: item.title,
      platform: item.platform,
      scheduledFor: item.scheduledFor,
      status: item.status,
    }))

  const platforms = [...new Set(content.map((item) => item.platform).filter(Boolean))].sort()

  return {
    currentMonth: new Intl.DateTimeFormat("en-US", {
      month: "long",
      year: "numeric",
    }).format(selectedMonth),
    monthKey: normalizedMonthKey,
    scheduledPosts,
    queuedPosts,
    platforms,
    backendStatus,
  }
}

export function buildGeneratedContent(options: {
  prompt: string
  type: string
  tone: string
  wordCount: string
  mode?: "generate" | "improve"
  existingContent?: string
}) {
  const prompt = options.prompt.trim()
  const contentType = options.type || "content"
  const tone = options.tone || "professional"
  const targetWords = Number(options.wordCount || 500)
  const mode = options.mode ?? "generate"

  if (mode === "improve" && options.existingContent?.trim()) {
    const baseContent = options.existingContent.trim()

    return `${baseContent}

## Refinement Notes

- Tighten the opening so the value is obvious in the first two sentences.
- Add one concrete example or proof point for the main claim.
- End with a direct call to action that matches the ${tone} tone.

## Suggested Next Step

Repurpose this ${contentType.toLowerCase()} into one short social teaser and one email summary to extend its reach.`
  }

  const sections =
    targetWords >= 1200
      ? ["Introduction", "Why It Matters", "Key Recommendations", "Execution Plan", "Conclusion"]
      : targetWords >= 700
        ? ["Introduction", "Key Ideas", "Recommended Actions", "Conclusion"]
        : ["Introduction", "Key Points", "Conclusion"]

  const sectionBodies = sections
    .map((section, index) => {
      if (section === "Introduction") {
        return `## ${section}

${prompt} matters because strong ${contentType.toLowerCase()} helps teams communicate clearly, build trust, and move their audience toward action. This draft uses a ${tone} tone so it feels consistent from the first line onward.`
      }

      if (section === "Conclusion") {
        return `## ${section}

The best next move is to turn this idea into a repeatable workflow: publish the first version, review the response, and use those signals to improve the next piece.`
      }

      return `## ${section}

${index}. Focus the message on a single outcome so the reader immediately understands the value.

${index + 1}. Support the idea with one useful detail, example, or proof point to keep the piece credible.

${index + 2}. Close each section with a practical takeaway that helps the audience know what to do next.`
    })
    .join("\n\n")

  return `# ${prompt}

Type: ${contentType}
Tone: ${tone}
Target Length: about ${targetWords} words

${sectionBodies}

## Repurposing Ideas

- Turn the strongest point into a short social post.
- Reuse the conclusion as an email call to action.
- Pull one statistic or claim into a visual asset caption.`
}
