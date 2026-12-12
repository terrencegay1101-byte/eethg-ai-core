"use client"

import { Bar, BarChart, LabelList, XAxis, YAxis } from "recharts"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { domainVolume } from "@/lib/dashboard-data"

const chartConfig = {
  exchanges: { label: "Exchanges", color: "var(--chart-1)" },
} satisfies ChartConfig

export function DomainChart() {
  return (
    <Card className="min-w-0">
      <CardHeader>
        <CardTitle>Work by domain agent</CardTitle>
        <CardDescription>Exchanges routed in the last 30 days</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="aspect-auto h-64 w-full">
          <BarChart data={domainVolume} layout="vertical" margin={{ left: 0, right: 32 }}>
            <YAxis
              dataKey="label"
              type="category"
              tickLine={false}
              axisLine={false}
              width={84}
            />
            <XAxis type="number" hide />
            <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel={false} />} />
            <Bar dataKey="exchanges" fill="var(--color-exchanges)" radius={4} barSize={22}>
              <LabelList
                dataKey="exchanges"
                position="right"
                offset={8}
                className="fill-foreground font-mono"
                fontSize={12}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
