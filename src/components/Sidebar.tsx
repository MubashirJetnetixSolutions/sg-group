"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Users,
  MessageSquare,
  Building2,
  KeyRound,
  Briefcase,
  CalendarDays,
  FolderGit2,
  TrendingUp,
  ShieldCheck,
  Settings,
  Heart,
  PanelLeftClose,
  PanelLeft,
  ChevronDown,
  AppWindow,
  ExternalLink,
} from "lucide-react";

interface NavItem {
  name: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
  isBottom?: boolean;
}

const navItems: NavItem[] = [
  { name: "Dashboard", href: "/", icon: Home },
  { name: "Team", href: "/team", icon: Users, badge: "14" },
  { name: "Messages", href: "/messages", icon: MessageSquare, badge: "3" },
  { name: "Elevated Center", href: "/elevated-center", icon: Building2 },
  { name: "Backstage Pass", href: "/backstage-pass", icon: KeyRound, badge: "VIP" },
  { name: "Agent Operations", href: "/agent-operations", icon: Briefcase },
  { name: "Calendar", href: "/calendar", icon: CalendarDays },
  { name: "Resource Hub", href: "/resource-hub", icon: FolderGit2 },
  { name: "Elevated Insight", href: "/elevated-insight", icon: TrendingUp },
  { name: "Admin Portal", href: "/admin-portal", icon: ShieldCheck },
  { name: "Settings", href: "/settings", icon: Settings, isBottom: true },
];

const applications = [
  { name: "CHATGPT", url: "https://chat.openai.com" },
  { name: "CANVA", url: "https://www.canva.com" },
  { name: "OUTLOOK", url: "https://outlook.office.com/mail" },
  { name: "DOTLOOP", url: "https://my.dotloop.com/loops" },
  { name: "LOFTY", url: "https://crm.lofty.com" },
  { name: "TEAMS", url: "https://teams.microsoft.com/v2/", isActiveStyle: true },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [isExpanded, setIsExpanded] = useState(false);
  const [appsOpen, setAppsOpen] = useState(true);
  const [collapsedAppsOpen, setCollapsedAppsOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/" || pathname === "/dashboard";
    }
    return pathname.startsWith(href);
  };

  const mainNav = navItems.filter((i) => !i.isBottom);
  const bottomNav = navItems.filter((i) => i.isBottom);

  return (
    <aside
      className={`sticky top-3 md:top-5 h-[calc(100vh-1.5rem)] md:h-[calc(100vh-2.5rem)] self-start shrink-0 z-30 flex flex-col justify-between py-6 px-3.5 transition-all duration-300 ease-in-out select-none sidebar-background-color ${isExpanded ? "w-64" : "w-[72px]"
        }`}
    >
      {/* Top Section */}
      <div className="flex flex-col items-center w-full">
        {/* Brand Logo matching the sleek circular dot in the mockup */}
        <div className="flex items-center justify-between w-full px-1 mb-6">
          <Link
            href="/"
            className="flex items-center gap-3 group transition-transform active:scale-95"
            title="SC Group"
          >
            <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-t from-[#1E293B] to-[#4E678D] flex items-center justify-center shadow-md shadow-slate-900/15 group-hover:bg-slate-800 transition-colors">
              {/* Outer circle with white inner circle matching the mockup logo */}
              <div className="w-5 h-5 rounded-full border-2 border-white flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
              </div>
            </div>
            {isExpanded && (
              <div className="flex flex-col overflow-hidden whitespace-nowrap animate-fadeIn">
                <span className="font-bold text-base text-slate-900 tracking-tight">
                  SC Group
                </span>
                <span className="text-[11px] font-medium text-slate-400">
                  Talent Platform
                </span>
              </div>
            )}
          </Link>

          {/* Expand / Collapse Button */}
          {isExpanded && (
            <button
              onClick={() => setIsExpanded(false)}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-white/60 transition-colors"
              title="Collapse sidebar"
            >
              <PanelLeftClose className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Navigation Items */}
        <nav className="flex flex-col gap-1.5 w-full">
          {mainNav.map((item) => {
            const active = isActive(item.href);
            const Icon = item.icon;

            return (
              <div key={item.name} className="relative group w-full">
                <Link
                  href={item.href}
                  className={`relative flex items-center gap-3.5 px-3 py-2 rounded-2xl font-medium text-sm transition-all duration-200 ${active
                    ? "bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white shadow-sm shadow-slate-900/20 active-outline"
                    : "text-slate-500 hover:text-slate-900 hover:bg-white/70"
                    }`}
                  title={!isExpanded ? item.name : undefined}
                >
                  <div className="flex items-center justify-center w-6 h-6 shrink-0">
                    <Icon
                      className={`w-5 h-5 transition-transform duration-200 ${active
                        ? "stroke-[2.2]"
                        : "stroke-[1.8] group-hover:scale-110"
                        }`}
                    />
                  </div>

                  {isExpanded && (
                    <span className="truncate whitespace-nowrap animate-fadeIn text-[13px] font-semibold">
                      {item.name}
                    </span>
                  )}

                  {isExpanded && item.badge && (
                    <span
                      className={`ml-auto px-1.5 py-0.5 text-[10px] font-bold rounded-full ${active
                        ? "bg-white/20 text-white"
                        : "bg-indigo-100 text-indigo-600"
                        }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>

                {/* Floating tooltip when collapsed */}
                {!isExpanded && (
                  <div className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 px-2.5 py-1 bg-gradient-to-t from-[#1E293B] to-[#4E678D]  text-white text-xs font-semibold rounded-lg opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 whitespace-nowrap shadow-lg z-50">
                    {item.name}
                    {item.badge && (
                      <span className="ml-1.5 px-1 bg-indigo-500 text-white rounded text-[10px]">
                        {item.badge}
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* ========================================================
            APPLICATIONS SECTION (Exact match to Mockup Image)
            Opens directly in browser via external links (No off-canvas)
        ======================================================== */}
        <div className="w-full mt-4 pt-3 border-t border-slate-200/50">
          {isExpanded ? (
            <div className="flex flex-col w-full animate-fadeIn">
              {/* Dropdown Header */}
              <button
                onClick={() => setAppsOpen(!appsOpen)}
                className="flex items-center justify-between w-full px-3 py-1.5 text-[11px] font-black tracking-wider text-slate-800 hover:text-slate-950 transition-colors uppercase"
              >
                <span>APPLICATIONS</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${appsOpen ? "rotate-0" : "-rotate-90"
                    }`}
                />
              </button>

              {/* Direct Link items matching the mockup */}
              {appsOpen && (
                <div className="flex flex-col gap-1 mt-1 pl-1">
                  {applications.map((app) => (
                    <a
                      key={app.name}
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group relative flex items-center justify-between px-3 py-2 rounded-xl text-[12px] font-bold tracking-wider transition-all duration-150 ${app.isActiveStyle
                        ? "bg-white text-slate-950 shadow-sm border border-slate-200/80"
                        : "text-slate-600 hover:text-slate-950 hover:bg-white/80"
                        }`}
                      title={`Open ${app.name} (${app.url})`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {/* Dot indicator matching the mockup */}
                        <span
                          className={`w-2 h-2 rounded-full shrink-0 ${app.isActiveStyle
                            ? "bg-slate-950"
                            : "bg-slate-400 group-hover:bg-slate-800"
                            }`}
                        />
                        <span className="truncate">{app.name}</span>
                      </div>

                      <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-slate-700 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          ) : (
            /* Collapsed Rail View: Applications Icon with Seamless Hover & Click Flyout */
            <div
              className="relative group w-full flex justify-center"
              onMouseLeave={() => setCollapsedAppsOpen(false)}
            >
              <button
                onClick={() => setCollapsedAppsOpen((v) => !v)}
                className="relative flex items-center justify-center w-10 h-10 rounded-2xl text-slate-500 hover:text-slate-900 hover:bg-white/70 transition-all"
                title="Applications (External Links)"
              >
                <AppWindow className="w-5 h-5 stroke-[1.8]" />
              </button>

              {/* Flyout menu with seamless pl-3 hover bridge (no gap!) */}
              <div
                className={`absolute left-full bottom-0 pl-3 z-50 transition-all duration-150 ${
                  collapsedAppsOpen
                    ? "block opacity-100 pointer-events-auto"
                    : "hidden group-hover:block pointer-events-auto"
                }`}
              >
                <div className="w-48 bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white p-2 rounded-2xl shadow-xl">
                  <span className="text-[10px] font-black text-slate-300 px-2 py-1 block tracking-wider uppercase">
                    APPLICATIONS
                  </span>
                  <div className="flex flex-col gap-1 mt-1">
                    {applications.map((app) => (
                      <a
                        key={app.name}
                        href={app.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-bold text-slate-200 hover:bg-white/20 hover:text-white transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-300 shrink-0" />
                          <span>{app.name}</span>
                        </div>
                        <ExternalLink className="w-3 h-3 text-slate-300" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col items-center gap-2 w-full pt-4 border-t border-slate-200/40">
        {/* Quick Expand Toggle for collapsed rail */}
        {!isExpanded && (
          <button
            onClick={() => setIsExpanded(true)}
            className="w-10 h-10 rounded-2xl flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-white/70 transition-all"
            title="Expand menu"
          >
            <PanelLeft className="w-5 h-5 stroke-[1.8]" />
          </button>
        )}



        {/* Settings */}
        {bottomNav.map((item) => {
          const active = isActive(item.href);
          const Icon = item.icon;

          return (
            <div key={item.name} className="relative group w-full">
              <Link
                href={item.href}
                className={`relative flex items-center gap-3.5 px-3 py-2 rounded-2xl font-medium text-sm transition-all duration-200 ${active
                  ? "bg-slate-900 text-white shadow-sm shadow-slate-900/20 active-outline"
                  : "text-slate-500 hover:text-slate-900 hover:bg-white/70"
                  }`}
                title={!isExpanded ? item.name : undefined}
              >
                <div className="flex items-center justify-center w-6 h-6 shrink-0">
                  <Icon
                    className={`w-5 h-5 ${active
                      ? "stroke-[2.2]"
                      : "stroke-[1.8] group-hover:rotate-45 transition-transform"
                      }`}
                  />
                </div>
                {isExpanded && (
                  <span className="truncate whitespace-nowrap animate-fadeIn text-[13px] font-semibold">
                    {item.name}
                  </span>
                )}
              </Link>

              {!isExpanded && (
                <div className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 px-2.5 py-1 bg-slate-900 text-white text-xs font-semibold rounded-lg opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 whitespace-nowrap shadow-lg z-50">
                  {item.name}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
