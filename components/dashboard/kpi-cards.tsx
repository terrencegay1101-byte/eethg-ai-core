import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { summary } from "@/lib/dashboard-data"

const metrics = [
  {
    label: "Exchanges (30 days)",
    value: summary.exchanges30d.toLocaleString("en-US"),
    note: "Routed through the orchestrator",
  },
  {
    label: "Approval rate",
    value: `${Math.round(summary.approvalRate * 100)}%`,
    note: "Approved of all reviewed",
  },
  {
    label: "Median review time",
    value: `${summary.medianReviewHours}h`,
    note: "Request to human decision",
  },
]

export function KpiCards() {
  return (
    <section aria-label="Key metrics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Card className="bg-warning text-warning-foreground ring-warning sm:col-span-2 xl:col-span-1">
        <CardHeader>
          <CardDescription className="text-warning-foreground/80">Awaiting your approval</CardDescription>
          <CardTitle className="font-mono text-4xl font-semibold tabular-nums">
            {summary.awaitingApproval}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-relaxed text-pretty">
            No external action runs until a named reviewer approves the exact payload and destination.
          </p>
        </CardContent>
        <CardFooter className="border-warning-foreground/15 bg-transparent">
          <Button
            variant="outline"
            size="sm"
            className="border-warning-foreground/25 bg-transparent text-warning-foreground hover:bg-warning-foreground/10 hover:text-warning-foreground"
            render={<a href="#exchanges" />}
            nativeButton={false}
          >
            Open review queue
            <ArrowRight data-icon="inline-end" />
          </Button>
        </CardFooter>
      </Card>
      {metrics.map((metric) => (
        <Card key={metric.label}>
          <CardHeader>
            <CardDescription>{metric.label}</CardDescription>
            <CardTitle className="font-mono text-3xl font-semibold tabular-nums">{metric.value}</CardTitle>
          </CardHeader>
          <CardContent className="mt-auto">
            <p className="text-sm text-muted-foreground">{metric.note}</p>
          </CardContent>
        </Card>
      ))}
    </section>
  )
}
