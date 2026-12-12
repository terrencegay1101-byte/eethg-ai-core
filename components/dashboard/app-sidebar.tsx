"use client"

import {
  ArrowLeftRight,
  BookOpen,
  Briefcase,
  ChevronsUpDown,
  ClipboardCheck,
  FileClock,
  GraduationCap,
  LayoutDashboard,
  Library,
  LogOut,
  Plug,
  Scale,
  Settings,
  Store,
  type LucideIcon,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { summary } from "@/lib/dashboard-data"

type NavItem = {
  title: string
  href: string
  icon: LucideIcon
  active?: boolean
  badge?: number
}

const studioNav: NavItem[] = [
  { title: "Overview", href: "#", icon: LayoutDashboard, active: true },
  { title: "Exchanges", href: "#exchanges", icon: ArrowLeftRight },
  { title: "Approvals", href: "#exchanges", icon: ClipboardCheck, badge: summary.awaitingApproval },
  { title: "Audit log", href: "#", icon: FileClock },
]

const agentNav: NavItem[] = [
  { title: "Governance", href: "#", icon: Scale },
  { title: "Education", href: "#", icon: GraduationCap },
  { title: "Commerce", href: "#", icon: Store },
  { title: "Workforce", href: "#", icon: Briefcase },
]

const sharedNav: NavItem[] = [
  { title: "Connectors", href: "#connectors", icon: Plug },
  { title: "Knowledge", href: "#", icon: Library },
  { title: "Charter", href: "#", icon: BookOpen },
  { title: "Settings", href: "#", icon: Settings },
]

function NavGroup({ label, items }: { label: string; items: NavItem[] }) {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>{label}</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => (
          <SidebarMenuItem key={item.title}>
            <SidebarMenuButton
              isActive={item.active}
              tooltip={item.title}
              render={<a href={item.href} aria-current={item.active ? "page" : undefined} />}
            >
              <item.icon />
              <span>{item.title}</span>
            </SidebarMenuButton>
            {item.badge ? <SidebarMenuBadge>{item.badge}</SidebarMenuBadge> : null}
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  )
}

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" render={<a href="#" />}>
              <div className="flex aspect-square size-8 items-center justify-center rounded-md bg-sidebar-primary font-mono text-xs font-semibold text-sidebar-primary-foreground">
                EE
              </div>
              <div className="flex flex-col gap-0.5 leading-none">
                <span className="font-semibold">EETHG Unified Studio</span>
                <span className="text-xs text-sidebar-foreground/70">AI Core Orchestrator</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavGroup label="Studio" items={studioNav} />
        <NavGroup label="Domain agents" items={agentNav} />
        <NavGroup label="Shared services" items={sharedNav} />
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={<SidebarMenuButton size="lg" className="data-popup-open:bg-sidebar-accent" />}
              >
                <Avatar className="size-8 rounded-md">
                  <AvatarFallback className="rounded-md">TG</AvatarFallback>
                </Avatar>
                <div className="flex min-w-0 flex-1 flex-col gap-0.5 text-left leading-tight">
                  <span className="truncate text-sm font-medium">Terrence H. Gay</span>
                  <span className="truncate text-xs text-sidebar-foreground/70">Human oversight</span>
                </div>
                <ChevronsUpDown className="ml-auto" />
              </DropdownMenuTrigger>
              <DropdownMenuContent side="top" align="start" className="min-w-56">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>EETHG Corps Inc.</DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    <Settings />
                    Account settings
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <LogOut />
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
