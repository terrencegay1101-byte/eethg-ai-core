import pg from "pg"
import { exchanges } from "/tmp/dashboard-data.mts"

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL })

try {
  let inserted = 0
  for (const e of exchanges) {
    const result = await pool.query(
      `INSERT INTO exchanges (exchange_id, created_at, purpose, domain, destination, approval_level, classification, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       ON CONFLICT (exchange_id) DO NOTHING`,
      [
        e.exchangeId,
        e.createdAt,
        e.purpose,
        e.domain,
        e.destination,
        e.approvalLevel,
        e.classification,
        e.status,
      ]
    )
    inserted += result.rowCount ?? 0
  }
  const { rows } = await pool.query("SELECT count(*)::int AS total FROM exchanges")
  console.log(`inserted ${inserted}, table now has ${rows[0].total} rows`)
} finally {
  await pool.end()
}
