import type { DashboardData } from "@/lib/data/exchanges"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export function StatCards({ stats }: { stats: DashboardData["stats"] }) {
  const items = [
    { label: "Total exchanges", value: stats.total },
    { label: "Awaiting approval", value: stats.pending },
    { label: "Approved", value: stats.approved },
    { label: "Items moved", value: stats.itemsMoved },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      {items.map((item) => (
        <Card key={item.label} size="sm">
          <CardHeader>
            <CardDescription>{item.label}</CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums">
              {item.value}
            </CardTitle>
          </CardHeader>
        </Card>
      ))}
    </div>
  )
}
