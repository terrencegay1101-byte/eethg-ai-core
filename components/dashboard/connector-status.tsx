import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  CONNECTOR_STATUS_LABELS,
  connectors,
  type ConnectorStatus as Status,
} from "@/lib/dashboard-data"

const STATUS_VARIANT: Record<Status, "default" | "secondary" | "outline" | "ghost"> = {
  write_enabled: "default",
  read_only: "secondary",
  not_connected: "outline",
  unavailable: "ghost",
}

export function ConnectorStatus() {
  return (
    <Card id="connectors" className="min-w-0 scroll-mt-20">
      <CardHeader>
        <CardTitle>Platform connectors</CardTitle>
        <CardDescription>Least-privilege scopes per adapter</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="flex flex-col divide-y">
          {connectors.map((c) => (
            <li key={c.platform} className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0">
              <div className="flex min-w-0 flex-col">
                <span className="truncate text-sm font-medium">{c.platform}</span>
                <span className="truncate text-xs text-muted-foreground">{c.role}</span>
              </div>
              <Badge variant={STATUS_VARIANT[c.status]}>{CONNECTOR_STATUS_LABELS[c.status]}</Badge>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
