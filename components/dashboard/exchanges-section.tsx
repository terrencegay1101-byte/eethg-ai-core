import { connection } from "next/server"
import { ExchangesTable } from "@/components/dashboard/exchanges-table"
import { Skeleton } from "@/components/ui/skeleton"
import { getExchanges } from "@/lib/data/exchanges"

export async function ExchangesSection() {
  await connection()
  const exchanges = await getExchanges()

  return <ExchangesTable exchanges={exchanges} />
}

export function ExchangesSectionSkeleton() {
  return (
    <div className="flex flex-col gap-3 rounded-xl border bg-card p-4">
      <Skeleton className="h-5 w-40" />
      <Skeleton className="h-9 w-full" />
      <Skeleton className="h-64 w-full" />
    </div>
  )
}
