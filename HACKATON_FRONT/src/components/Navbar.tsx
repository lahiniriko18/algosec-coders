"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  LayoutDashboard,
  FileText,
  Heart,
  MapPin,
  TrendingUp,
  Network,
  Settings,
  HelpCircle,
  Sparkles,
  BookOpen,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface NavItem {
  label: string;
  icon: React.ElementType;
  href?: string;
  active?: boolean;
  badge?: number;
}

interface SidebarProps {
  collapsed?: boolean;
  className?: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const primaryNav: NavItem[] = [
  { label: "Dashboard", icon: LayoutDashboard, active: true },
  { label: "My Notes", icon: FileText },
  { label: "Emotions", icon: Heart },
  { label: "Places", icon: MapPin },
  { label: "Timeline", icon: TrendingUp },
  { label: "Connections", icon: Network },
];

const bottomNav: NavItem[] = [
  { label: "Settings", icon: Settings },
  { label: "Help", icon: HelpCircle },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function NavLink({ item, collapsed }: { item: NavItem; collapsed: boolean }) {
  const Icon = item.icon;

  const inner = (
    <Button
      variant="ghost"
      className={cn(
        "w-full justify-start gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
        item.active
          ? "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300"
          : "text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100",
        collapsed && "justify-center px-2",
      )}
    >
      <Icon
        className={cn(
          "h-4.5 w-4.5 shrink-0",
          item.active ? "text-violet-600 dark:text-violet-400" : "opacity-70",
        )}
      />
      {!collapsed && <span>{item.label}</span>}
      {!collapsed && item.badge && (
        <Badge
          variant="secondary"
          className="ml-auto rounded-full bg-violet-100 px-1.5 py-0 text-[10px] text-violet-700"
        >
          {item.badge}
        </Badge>
      )}
    </Button>
  );

  if (collapsed) {
    return (
      <TooltipProvider delayDuration={100}>
        <Tooltip>
          <TooltipTrigger asChild>{inner}</TooltipTrigger>
          <TooltipContent side="right" className="text-xs">
            {item.label}
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  return inner;
}

// ─── Main Sidebar ─────────────────────────────────────────────────────────────

export function Navbar({ collapsed = false, className }: SidebarProps) {
  return (
    <aside
      className={cn(
        "flex h-screen flex-col bg-white dark:bg-slate-950",
        "border-r border-slate-200 dark:border-slate-800",
        "transition-all duration-300 ease-in-out",
        collapsed ? "w-16" : "w-56",
        className,
      )}
    >
      {/* ── Logo ── */}
      <div
        className={cn(
          "flex items-center gap-3 px-4 py-5",
          collapsed && "justify-center px-2",
        )}
      >
        {/* Icon mark */}
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-violet-500 to-indigo-600 shadow-sm">
          <BookOpen className="h-4 w-4 text-white" />
        </div>

        {!collapsed && (
          <div className="flex flex-col leading-none">
            <span className="text-sm font-bold tracking-tight text-slate-800 dark:text-slate-100">
              Living Notebook
            </span>
            <span className="text-[9px] font-semibold uppercase tracking-widest text-slate-400">
              Reflective Sanctuary
            </span>
          </div>
        )}
      </div>

      <Separator className="mx-3 mb-3 w-auto" />

      {/* ── Primary Navigation ── */}
      <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto px-2">
        {primaryNav.map((item) => (
          <NavLink key={item.label} item={item} collapsed={collapsed} />
        ))}
      </nav>

      {/* ── Upgrade Banner ── */}
      {!collapsed && (
        <div className="mx-3 mb-3 overflow-hidden rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 p-4 text-white shadow-md">
          <div className="mb-2 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-violet-200" />
            <span className="text-xs font-semibold tracking-wide">
              Upgrade / Insights
            </span>
          </div>
          <p className="mb-3 text-[11px] leading-relaxed text-violet-100">
            Unlock deep AI synthesis and pattern analysis.
          </p>
          <Button
            size="sm"
            className="h-7 w-full rounded-lg bg-white/20 text-[11px] font-semibold text-white backdrop-blur-sm hover:bg-white/30"
          >
            Explore Insights
          </Button>
        </div>
      )}

      {collapsed && (
        <TooltipProvider delayDuration={100}>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="icon"
                className="mx-auto mb-3 h-9 w-9 rounded-xl bg-linear-to-br from-violet-500 to-indigo-600 text-white hover:from-violet-600 hover:to-indigo-700"
              >
                <Sparkles className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right" className="text-xs">
              Upgrade / Insights
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}

      <Separator className="mx-3 w-auto" />

      {/* ── Bottom Nav ── */}
      <nav className="flex flex-col gap-0.5 px-2 py-2">
        {bottomNav.map((item) => (
          <NavLink key={item.label} item={item} collapsed={collapsed} />
        ))}
      </nav>

      {/* ── User Profile ── */}
      <Separator className="mx-3 w-auto" />
      <div
        className={cn(
          "flex items-center gap-3 p-3",
          collapsed && "justify-center",
        )}
      >
        <Avatar className="h-8 w-8 shrink-0 ring-2 ring-violet-200 dark:ring-violet-800">
          <AvatarImage src="/avatars/elena.jpg" alt="Elena Vance" />
          <AvatarFallback className="bg-violet-100 text-xs font-bold text-violet-700">
            EV
          </AvatarFallback>
        </Avatar>

        {!collapsed && (
          <div className="flex min-w-0 flex-col leading-tight">
            <span className="truncate text-[13px] font-semibold text-slate-800 dark:text-slate-100">
              Elena Vance
            </span>
            <span className="truncate text-[10px] text-slate-400">
              Mindful Explorer
            </span>
          </div>
        )}
      </div>
    </aside>
  );
}

export default Navbar;
