"use client"

import { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import type { DashboardData } from "@/lib/data/exchanges"
import {
  Card,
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

const dailyConfig = {
  inbound: { label: "Inbound", color: "var(--chart-1)" },
  outbound: { label: "Outbound", color: "var(--chart-2)" },
} satisfies ChartConfig

const platformConfig = {
  items: { label: "Items moved", color: "var(--chart-1)" },
} satisfies ChartConfig

function formatDay(value: string) {
  return new Date(`${value}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  })
}

export function ExchangeCharts({
  daily,
  byPlatform,
}: Pick<DashboardData, "daily" | "byPlatform">) {
  return (
    <div className="grid gap-4 lg:grid-cols-5">
      <Card className="lg:col-span-3">
        <CardHeader>
          <CardTitle>Exchanges per day</CardTitle>
          <CardDescription>Inbound and outbound, last 14 days</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={dailyConfig} className="h-56 w-full sm:h-64">
            <AreaChart data={daily} margin={{ left: 0, right: 8, top: 8 }}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="day"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                minTickGap={24}
                tickFormatter={formatDay}
              />
              <YAxis
                width={28}
                tickLine={false}
                axisLine={false}
                allowDecimals={false}
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    labelFormatter={(value) => formatDay(String(value))}
                  />
                }
              />
              <Area
                dataKey="inbound"
                type="monotone"
                stackId="a"
                stroke="var(--color-inbound)"
                fill="var(--color-inbound)"
                fillOpacity={0.25}
              />
              <Area
                dataKey="outbound"
                type="monotone"
                stackId="a"
                stroke="var(--color-outbound)"
                fill="var(--color-outbound)"
                fillOpacity={0.35}
              />
              <ChartLegend content={<ChartLegendContent />} />
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Approved items by platform</CardTitle>
          <CardDescription>Only human-approved exchanges count</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={platformConfig} className="h-56 w-full sm:h-64">
            <BarChart
              data={byPlatform}
              layout="vertical"
              margin={{ left: 0, right: 8 }}
            >
              <CartesianGrid horizontal={false} />
              <YAxis
                dataKey="platform"
                type="category"
                width={96}
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 12 }}
              />
              <XAxis type="number" hide />
              <ChartTooltip content={<ChartTooltipContent hideLabel />} />
              <Bar dataKey="items" fill="var(--color-items)" radius={4} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}
