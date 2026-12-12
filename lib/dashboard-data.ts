export type Domain = "governance" | "education" | "commerce" | "workforce" | "shared"

export type ExchangeStatus =
  | "draft"
  | "review_required"
  | "approved"
  | "executed"
  | "rejected"
  | "cancelled"

export type DataClassification = "public" | "internal" | "confidential" | "restricted"

export type Exchange = {
  exchangeId: string
  createdAt: string
  purpose: string
  domain: Domain
  destination: string
  approvalLevel: number
  classification: DataClassification
  status: ExchangeStatus
}

export type ConnectorStatus =
  | "unavailable"
  | "not_connected"
  | "read_only"
  | "write_enabled"

export type Connector = {
  platform: string
  role: string
  status: ConnectorStatus
}

export const DOMAIN_LABELS: Record<Domain, string> = {
  governance: "Governance",
  education: "Education",
  commerce: "Commerce",
  workforce: "Workforce",
  shared: "Shared",
}

export const STATUS_LABELS: Record<ExchangeStatus, string> = {
  draft: "Draft",
  review_required: "Review required",
  approved: "Approved",
  executed: "Executed",
  rejected: "Rejected",
  cancelled: "Cancelled",
}

export const CONNECTOR_STATUS_LABELS: Record<ConnectorStatus, string> = {
  unavailable: "Unavailable",
  not_connected: "Not connected",
  read_only: "Read-only",
  write_enabled: "Write-enabled",
}

const PURPOSES: Record<Domain, string[]> = {
  governance: [
    "Map AI policy to CTC data guidelines",
    "Risk review: Notion connector scopes",
    "Draft consent notice for memory exchange",
  ],
  education: [
    "Skills map for internship pathway",
    "Curriculum outline: AI literacy module",
    "Explain fair-exchange protocol to students",
  ],
  commerce: [
    "Partner proposal summary for review",
    "Workforce pilot budget scenario",
    "Vendor comparison for hosting",
  ],
  workforce: [
    "Internship placement checklist",
    "Pilot cohort progress report",
    "Mentor matching criteria draft",
  ],
  shared: [
    "Snapshot export for ChatGPT Edu",
    "Audit summary for weekly review",
    "Import approved context from Copilot",
  ],
}

const DESTINATIONS = ["GitHub", "Notion", "Vercel", "Outlook", "ChatGPT Edu", "Copilot", null]
const DOMAINS: Domain[] = ["governance", "education", "commerce", "workforce", "shared"]
const CLASSIFICATIONS: DataClassification[] = ["public", "internal", "internal", "confidential", "restricted"]
const STATUSES: ExchangeStatus[] = [
  "executed",
  "approved",
  "review_required",
  "executed",
  "draft",
  "approved",
  "rejected",
  "executed",
  "review_required",
  "cancelled",
]

const REFERENCE_DATE = Date.UTC(2026, 11, 11, 15, 0, 0)
const HOUR = 60 * 60 * 1000

function seeded(index: number) {
  const x = Math.sin(index * 9301 + 49297) * 233280
  return x - Math.floor(x)
}

export const exchanges: Exchange[] = Array.from({ length: 48 }, (_, i) => {
  const domain = DOMAINS[i % DOMAINS.length]
  const purposes = PURPOSES[domain]
  const destination = DESTINATIONS[Math.floor(seeded(i) * DESTINATIONS.length)]
  return {
    exchangeId: `EX-${(2611 - i).toString().padStart(5, "0")}`,
    createdAt: new Date(REFERENCE_DATE - i * 14 * HOUR - Math.floor(seeded(i + 7) * 6) * HOUR).toISOString(),
    purpose: purposes[i % purposes.length],
    domain,
    destination: destination ?? "Internal only",
    approvalLevel: Math.floor(seeded(i + 3) * 5),
    classification: CLASSIFICATIONS[Math.floor(seeded(i + 11) * CLASSIFICATIONS.length)],
    status: STATUSES[i % STATUSES.length],
  }
})

export type DailyVolume = { date: string; approved: number; review: number; rejected: number }

export const dailyVolume: DailyVolume[] = Array.from({ length: 30 }, (_, i) => {
  const day = new Date(REFERENCE_DATE - (29 - i) * 24 * HOUR)
  const trend = 8 + Math.round(i * 0.35)
  return {
    date: day.toISOString().slice(0, 10),
    approved: trend + Math.round(seeded(i) * 6),
    review: 2 + Math.round(seeded(i + 40) * 5),
    rejected: Math.round(seeded(i + 80) * 3),
  }
})

export const domainVolume = DOMAINS.map((domain, i) => ({
  domain,
  label: DOMAIN_LABELS[domain],
  exchanges: [64, 51, 23, 47, 38][i],
}))

export const connectors: Connector[] = [
  { platform: "GitHub", role: "Source of truth", status: "write_enabled" },
  { platform: "Vercel", role: "Deployment target", status: "write_enabled" },
  { platform: "Notion", role: "Knowledge base", status: "read_only" },
  { platform: "ChatGPT Edu", role: "Agent runtime", status: "read_only" },
  { platform: "Microsoft Copilot", role: "Reviewed handoff", status: "not_connected" },
  { platform: "Outlook", role: "Correspondence", status: "not_connected" },
  { platform: "Gmail", role: "Correspondence", status: "not_connected" },
  { platform: "Google Drive", role: "Documents", status: "unavailable" },
]

export const summary = {
  exchanges30d: dailyVolume.reduce((sum, d) => sum + d.approved + d.review + d.rejected, 0),
  awaitingApproval: exchanges.filter((e) => e.status === "review_required").length,
  approvalRate: 0.91,
  medianReviewHours: 3.4,
}
