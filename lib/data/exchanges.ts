import "server-only"

import { desc } from "drizzle-orm"
import { db } from "@/lib/db"
import { memoryExchanges } from "@/lib/db/schema"

export type ExchangeRow = {
  id: number
  reference: string
  platform: string
  direction: "inbound" | "outbound"
  category: string
  summary: string
  status: "pending" | "approved" | "rejected"
  approvedBy: string | null
  items: number
  createdAt: string
}

export type DashboardData = {
  rows: ExchangeRow[]
  stats: {
    total: number
    pending: number
    approved: number
    rejected: number
    itemsMoved: number
  }
  daily: { day: string; inbound: number; outbound: number }[]
  byPlatform: { platform: string; items: number }[]
}

const DAYS = 14

function dayKey(date: Date) {
  return date.toISOString().slice(0, 10)
}

export async function getDashboardData(): Promise<DashboardData> {
  const records = await db
    .select()
    .from(memoryExchanges)
    .orderBy(desc(memoryExchanges.createdAt))
    .limit(200)

  const rows: ExchangeRow[] = records.map((record) => ({
    id: record.id,
    reference: record.reference,
    platform: record.platform,
    direction: record.direction === "inbound" ? "inbound" : "outbound",
    category: record.category,
    summary: record.summary,
    status:
      record.status === "approved" || record.status === "rejected"
        ? record.status
        : "pending",
    approvedBy: record.approvedBy,
    items: record.items,
    createdAt: record.createdAt.toISOString(),
  }))

  const stats = {
    total: rows.length,
    pending: rows.filter((row) => row.status === "pending").length,
    approved: rows.filter((row) => row.status === "approved").length,
    rejected: rows.filter((row) => row.status === "rejected").length,
    itemsMoved: rows
      .filter((row) => row.status === "approved")
      .reduce((sum, row) => sum + row.items, 0),
  }

  const today = new Date()
  const buckets = new Map<string, { inbound: number; outbound: number }>()
  for (let offset = DAYS - 1; offset >= 0; offset--) {
    const date = new Date(today)
    date.setUTCDate(today.getUTCDate() - offset)
    buckets.set(dayKey(date), { inbound: 0, outbound: 0 })
  }
  for (const row of rows) {
    const bucket = buckets.get(row.createdAt.slice(0, 10))
    if (bucket) bucket[row.direction] += 1
  }
  const daily = Array.from(buckets, ([day, counts]) => ({ day, ...counts }))

  const platformTotals = new Map<string, number>()
  for (const row of rows) {
    if (row.status !== "approved") continue
    platformTotals.set(
      row.platform,
      (platformTotals.get(row.platform) ?? 0) + row.items
    )
  }
  const byPlatform = Array.from(platformTotals, ([platform, items]) => ({
    platform,
    items,
  })).sort((a, b) => b.items - a.items)

  return { rows, stats, daily, byPlatform }
}
