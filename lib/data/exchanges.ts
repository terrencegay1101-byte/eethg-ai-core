import "server-only"

import { desc } from "drizzle-orm"
import { db } from "@/lib/db"
import { exchanges } from "@/lib/db/schema"
import type {
  DataClassification,
  Domain,
  Exchange,
  ExchangeStatus,
} from "@/lib/dashboard-data"

export async function getExchanges(): Promise<Exchange[]> {
  const records = await db
    .select()
    .from(exchanges)
    .orderBy(desc(exchanges.createdAt))
    .limit(500)

  return records.map((record) => ({
    exchangeId: record.exchangeId,
    createdAt: record.createdAt.toISOString(),
    purpose: record.purpose,
    domain: record.domain as Domain,
    destination: record.destination,
    approvalLevel: record.approvalLevel,
    classification: record.classification as DataClassification,
    status: record.status as ExchangeStatus,
  }))
}
