"use client"

import { useMemo, useState } from "react"
import { ArrowDownLeftIcon, ArrowUpRightIcon, SearchIcon } from "lucide-react"
import type { ExchangeRow } from "@/lib/data/exchanges"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

type Filter = "all" | ExchangeRow["status"]

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
]

const statusVariant = {
  approved: "secondary",
  pending: "warning",
  rejected: "destructive",
} as const

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  })
}

export function ExchangesTable({ rows }: { rows: ExchangeRow[] }) {
  const [filter, setFilter] = useState<Filter>("all")
  const [query, setQuery] = useState("")

  const visibleRows = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return rows.filter((row) => {
      if (filter !== "all" && row.status !== filter) return false
      if (!needle) return true
      return [row.reference, row.platform, row.category, row.summary]
        .join(" ")
        .toLowerCase()
        .includes(needle)
    })
  }, [rows, filter, query])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Exchange log</CardTitle>
        <CardDescription>
          Live from the database. Nothing moves without human approval.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search platform, category, summary"
              aria-label="Search exchanges"
              className="pl-8"
            />
          </div>
          <ToggleGroup
            variant="outline"
            value={[filter]}
            onValueChange={(next) => setFilter((next[0] as Filter) ?? "all")}
            aria-label="Filter by status"
            className="max-w-full overflow-x-auto"
          >
            {filters.map((item) => (
              <ToggleGroupItem key={item.value} value={item.value}>
                {item.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Exchange</TableHead>
              <TableHead className="hidden md:table-cell">Category</TableHead>
              <TableHead className="hidden sm:table-cell">Direction</TableHead>
              <TableHead className="hidden lg:table-cell">Approved by</TableHead>
              <TableHead className="text-right">Items</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden text-right sm:table-cell">Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visibleRows.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="h-24 text-center text-muted-foreground"
                >
                  No exchanges match your filters.
                </TableCell>
              </TableRow>
            ) : (
              visibleRows.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="max-w-[16rem] whitespace-normal">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-medium">{row.platform}</span>
                      <span className="text-xs text-muted-foreground">
                        <span className="font-mono">{row.reference}</span>
                        {" · "}
                        {row.summary}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {row.category}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge variant="outline">
                      {row.direction === "inbound" ? (
                        <ArrowDownLeftIcon data-icon="inline-start" />
                      ) : (
                        <ArrowUpRightIcon data-icon="inline-start" />
                      )}
                      {row.direction === "inbound" ? "Inbound" : "Outbound"}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground lg:table-cell">
                    {row.approvedBy ?? "—"}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {row.items}
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[row.status]}>
                      {row.status.charAt(0).toUpperCase() + row.status.slice(1)}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden text-right text-muted-foreground sm:table-cell">
                    {formatDate(row.createdAt)}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
