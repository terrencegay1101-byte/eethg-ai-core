import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core"

export const exchanges = pgTable("exchanges", {
  id: serial("id").primaryKey(),
  exchangeId: text("exchange_id").notNull().unique(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  purpose: text("purpose").notNull(),
  domain: text("domain").notNull(),
  destination: text("destination").notNull(),
  approvalLevel: integer("approval_level").notNull().default(0),
  classification: text("classification").notNull(),
  status: text("status").notNull().default("draft"),
})
