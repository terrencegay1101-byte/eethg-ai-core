import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core"

export const memoryExchanges = pgTable("memory_exchanges", {
  id: serial("id").primaryKey(),
  reference: text("reference").notNull().unique(),
  platform: text("platform").notNull(),
  direction: text("direction").notNull(),
  category: text("category").notNull(),
  summary: text("summary").notNull(),
  status: text("status").notNull().default("pending"),
  approvedBy: text("approved_by"),
  items: integer("items").notNull().default(1),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
})

export type MemoryExchange = typeof memoryExchanges.$inferSelect
