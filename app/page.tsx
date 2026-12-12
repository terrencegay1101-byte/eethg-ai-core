import { AppSidebar } from "@/components/dashboard/app-sidebar"
import { ConnectorStatus } from "@/components/dashboard/connector-status"
import { DomainChart } from "@/components/dashboard/domain-chart"
import { ExchangeVolumeChart } from "@/components/dashboard/exchange-volume-chart"
import {
  ExchangesSection,
  ExchangesSectionSkeleton,
} from "@/components/dashboard/exchanges-section"
import { KpiCards } from "@/components/dashboard/kpi-cards"
import { SiteHeader } from "@/components/dashboard/site-header"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { Suspense } from "react"

export default function DashboardPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-semibold tracking-tight text-balance">Overview</h1>
            <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
              Two-way fair exchange across EETHG agents and platforms. Every external action waits for human approval.
            </p>
          </div>
          <KpiCards />
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
            <div className="min-w-0 lg:col-span-3">
              <ExchangeVolumeChart />
            </div>
            <div className="min-w-0 lg:col-span-2">
              <DomainChart />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
            <div className="min-w-0 xl:col-span-2">
              <Suspense fallback={<ExchangesSectionSkeleton />}>
                <ExchangesSection />
              </Suspense>
            </div>
            <ConnectorStatus />
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
