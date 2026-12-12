"use client"

import { useMemo, useState } from "react"
import { ChevronLeft, ChevronRight, Search } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DOMAIN_LABELS,
  STATUS_LABELS,
  type Exchange,
  type ExchangeStatus,
} from "@/lib/dashboard-data"

const PAGE_SIZE = 8

const STATUS_VARIANT: Record<ExchangeStatus, "default" | "secondary" | "outline" | "destructive" | "warning"> = {
  draft: "outline",
  review_required: "warning",
  approved: "secondary",
  executed: "default",
  rejected: "destructive",
  cancelled: "outline",
}

const statusItems = [
  { value: "all", label: "All statuses" },
  ...(Object.keys(STATUS_LABELS) as ExchangeStatus[]).map((s) => ({ value: s, label: STATUS_LABELS[s] })),
]

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  })
}

export function ExchangesTable({ exchanges }: { exchanges: Exchange[] }) {
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState<string>("all")
  const [page, setPage] = useState(0)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return exchanges.filter((e) => {
      if (status !== "all" && e.status !== status) return false
      if (!q) return true
      return (
        e.exchangeId.toLowerCase().includes(q) ||
        e.purpose.toLowerCase().includes(q) ||
        e.destination.toLowerCase().includes(q)
      )
    })
  }, [exchanges, query, status])

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, pageCount - 1)
  const rows = filtered.slice(currentPage * PAGE_SIZE, currentPage * PAGE_SIZE + PAGE_SIZE)

  return (
    <Card id="exchanges" className="min-w-0 scroll-mt-20">
      <CardHeader>
        <CardTitle>Exchange envelopes</CardTitle>
        <CardDescription>Every request, its destination, and where it sits in human review</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative sm:max-w-xs sm:flex-1">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              type="search"
              placeholder="Search ID, purpose, destination"
              aria-label="Search exchanges"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setPage(0)
              }}
              className="pl-8"
            />
          </div>
          <Select
            items={statusItems}
            value={status}
            onValueChange={(value) => {
              setStatus(String(value ?? "all"))
              setPage(0)
            }}
          >
            <SelectTrigger className="w-full sm:w-44" aria-label="Filter by status">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {statusItems.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-3">Exchange</TableHead>
                <TableHead className="hidden md:table-cell">Domain</TableHead>
                <TableHead className="hidden lg:table-cell">Destination</TableHead>
                <TableHead className="hidden sm:table-cell text-center">Level</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden 2xl:table-cell pr-3 text-right">Created (UTC)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                    No exchanges match these filters.
                  </TableCell>
                </TableRow>
              ) : (
                rows.map((e) => (
                  <TableRow key={e.exchangeId}>
                    <TableCell className="max-w-56 pl-3 sm:max-w-80">
                      <div className="flex flex-col gap-0.5">
                        <span className="font-mono text-xs text-muted-foreground">{e.exchangeId}</span>
                        <span className="truncate font-medium">{e.purpose}</span>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">{DOMAIN_LABELS[e.domain]}</TableCell>
                    <TableCell className="hidden lg:table-cell text-muted-foreground">{e.destination}</TableCell>
                    <TableCell className="hidden sm:table-cell text-center font-mono">{e.approvalLevel}</TableCell>
                    <TableCell>
                      <Badge variant={STATUS_VARIANT[e.status]}>{STATUS_LABELS[e.status]}</Badge>
                    </TableCell>
                    <TableCell className="hidden 2xl:table-cell pr-3 text-right font-mono text-xs text-muted-foreground">
                      {formatDate(e.createdAt)}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
      <CardFooter className="justify-between gap-2">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {filtered.length === 0
            ? "0 results"
            : `${currentPage * PAGE_SIZE + 1}–${Math.min((currentPage + 1) * PAGE_SIZE, filtered.length)} of ${filtered.length}`}
        </p>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage(currentPage - 1)}
            disabled={currentPage === 0}
          >
            <ChevronLeft data-icon="inline-start" />
            Prev
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage(currentPage + 1)}
            disabled={currentPage >= pageCount - 1}
          >
            Next
            <ChevronRight data-icon="inline-end" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}
