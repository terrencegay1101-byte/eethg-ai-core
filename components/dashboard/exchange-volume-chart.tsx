"use client"

import { useState } from "react"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { dailyVolume } from "@/lib/dashboard-data"

const chartConfig = {
  approved: { label: "Approved", color: "var(--chart-1)" },
  review: { label: "Review required", color: "var(--chart-2)" },
  rejected: { label: "Rejected", color: "var(--chart-4)" },
} satisfies ChartConfig

const RANGES = [
  { value: "7", label: "7d" },
  { value: "14", label: "14d" },
  { value: "30", label: "30d" },
]

function formatDay(value: string) {
  return new Date(`${value}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  })
}

export function ExchangeVolumeChart() {
  const [range, setRange] = useState("30")
  const data = dailyVolume.slice(-Number(range))

  return (
    <Card className="min-w-0">
      <CardHeader>
        <CardTitle>Exchange volume</CardTitle>
        <CardDescription>Daily exchanges by human decision</CardDescription>
        <CardAction>
          <ToggleGroup
            variant="outline"
            size="sm"
            spacing={0}
            value={[range]}
            onValueChange={(value) => {
              if (value[0]) setRange(String(value[0]))
            }}
            aria-label="Time range"
          >
            {RANGES.map((r) => (
              <ToggleGroupItem key={r.value} value={r.value} aria-label={`Last ${r.value} days`}>
                {r.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </CardAction>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="aspect-auto h-64 w-full">
          <AreaChart data={data} margin={{ left: -16, right: 8 }}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={24}
              tickFormatter={formatDay}
            />
            <YAxis tickLine={false} axisLine={false} tickMargin={4} width={40} allowDecimals={false} />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" labelFormatter={(v) => formatDay(String(v))} />}
            />
            <Area
              dataKey="rejected"
              type="monotone"
              stackId="a"
              fill="var(--color-rejected)"
              fillOpacity={0.5}
              stroke="var(--color-rejected)"
            />
            <Area
              dataKey="review"
              type="monotone"
              stackId="a"
              fill="var(--color-review)"
              fillOpacity={0.55}
              stroke="var(--color-review)"
            />
            <Area
              dataKey="approved"
              type="monotone"
              stackId="a"
              fill="var(--color-approved)"
              fillOpacity={0.25}
              stroke="var(--color-approved)"
            />
            <ChartLegend content={<ChartLegendContent />} />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
