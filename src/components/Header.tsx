"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  Bell,
  LogOut,
  Settings,
  CheckCircle2,
  Clock,
  FileText,
  Calendar,
} from "lucide-react";

interface HeaderProps {
  title?: string;
  subtitle?: string;
}

export default function Header({
  title = "Good morning, Alexandra",
  subtitle = "You have 3 meetings today",
}: HeaderProps) {
  const [searchValue, setSearchValue] = useState("");
  const [hasUnread, setHasUnread] = useState(true);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const controlsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        controlsRef.current &&
        !controlsRef.current.contains(event.target as Node)
      ) {
        setIsNotificationsOpen(false);
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const notifications = [
    {
      id: "1",
      title: "New Deal Submission",
      desc: "Carly Restrepo submitted a deal for 241 Cook Ave.",
      time: "12 mins ago",
      unread: true,
      icon: FileText,
    },
    {
      id: "2",
      title: "Upcoming Event Reminder",
      desc: "Augusta Branch Office Grand Opening starts soon.",
      time: "1 hour ago",
      unread: true,
      icon: Calendar,
    },
    {
      id: "3",
      title: "Team Announcement",
      desc: "Deal must be submitted 2 weeks prior to closing.",
      time: "Yesterday",
      unread: false,
      icon: CheckCircle2,
    },
  ];

  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-7 select-none relative z-30">
      {/* Left Title & Subtitle */}
      <div>
        <h1 className="text-[26px] md:text-[28px] font-bold text-slate-900 tracking-tight leading-tight">
          {title}
        </h1>
        <p className="text-[13px] font-medium text-slate-400 mt-0.5">
          {subtitle}
        </p>
      </div>

      {/* Right Controls: Search, Notification, User Profile */}
      <div
        ref={controlsRef}
        className="flex items-center gap-3 self-end md:self-auto relative"
      >
        {/* Pill Search Bar */}
        <div className="relative flex items-center">
          <div className="flex items-center gap-2.5 bg-white/80 hover:bg-white backdrop-blur-md px-4 py-2.5 rounded-full border border-slate-200/50 shadow-[0_2px_8px_rgba(0,0,0,0.02)] transition-all duration-200 focus-within:ring-2 focus-within:ring-slate-900/10 focus-within:bg-white w-56 md:w-80">
            <Search className="w-4 h-4 text-slate-400 shrink-0 stroke-[2]" />
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search"
              className="w-full bg-transparent text-[13px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Notification Bell Button & Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setIsNotificationsOpen((prev) => !prev);
              setIsProfileOpen(false);
              setHasUnread(false);
            }}
            className="relative w-10 h-10 rounded-full flex items-center justify-center bg-white/70 hover:bg-white text-slate-600 hover:text-slate-900 border border-slate-200/50 shadow-sm transition-all duration-150 active:scale-95"
            title="Notifications"
          >
            <Bell className="w-4 h-4 stroke-[2]" />
            {hasUnread && (
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-purple-600 ring-2 ring-white" />
            )}
          </button>

          {isNotificationsOpen && (
            <div className="absolute right-0 mt-2.5 w-80 bg-white rounded-3xl shadow-xl border border-slate-100 p-4 z-50 animate-fadeIn">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                  Notifications
                </h4>
                <button
                  onClick={() => setHasUnread(false)}
                  className="text-[11px] font-bold text-slate-400 hover:text-slate-800"
                >
                  Mark all read
                </button>
              </div>

              <div className="space-y-2.5 max-h-72 overflow-y-auto">
                {notifications.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.id}
                      className="p-2.5 rounded-2xl hover:bg-slate-50 transition-colors flex items-start gap-3 cursor-pointer"
                    >
                      <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-slate-900 leading-snug">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-slate-500 leading-snug mt-0.5">
                          {item.desc}
                        </p>
                        <span className="text-[10px] text-slate-400 font-medium flex items-center gap-1 mt-1">
                          <Clock className="w-3 h-3" />
                          {item.time}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Avatar & Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setIsProfileOpen((prev) => !prev);
              setIsNotificationsOpen(false);
            }}
            className="flex items-center pl-1 cursor-pointer group focus:outline-none"
            title="Account Menu"
          >
            <div className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-white shadow-sm transition-transform duration-200 group-hover:scale-105 bg-gradient-to-tr from-purple-200 to-indigo-100 flex items-center justify-center">
              <svg
                viewBox="0 0 36 36"
                fill="none"
                role="img"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
              >
                <mask
                  id="mask__alexandra"
                  maskUnits="userSpaceOnUse"
                  x="0"
                  y="0"
                  width="36"
                  height="36"
                >
                  <rect width="36" height="36" rx="72" fill="#FFFFFF" />
                </mask>
                <g mask="url(#mask__alexandra)">
                  <rect width="36" height="36" fill="#F8C0A8" />
                  <path
                    d="M0 16c6-4 12-4 18 0s12 4 18 0v20H0V16z"
                    fill="#1E293B"
                  />
                  <circle cx="18" cy="14" r="8" fill="#FCE1D4" />
                  <path
                    d="M10 13c0-5 3.5-9 8-9s8 4 8 9c0 2-1 4-2 5-1-3-3-4-6-4s-5 1-6 4c-1-1-2-3-2-5z"
                    fill="#18181B"
                  />
                </g>
              </svg>
            </div>
          </button>

          {isProfileOpen && (
            <div className="absolute right-0 mt-2.5 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 z-50 animate-fadeIn">
              <div className="px-3 py-2 border-b border-slate-100 mb-1">
                <p className="text-xs font-black text-slate-900 truncate">
                  Brittany Schoonover
                </p>
                <p className="text-[10px] font-medium text-slate-400 truncate">
                  brittany.schoonover@cbrealty.com
                </p>
              </div>

              <Link
                href="/settings"
                onClick={() => setIsProfileOpen(false)}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <Settings className="w-3.5 h-3.5 text-slate-500" />
                <span>Settings</span>
              </Link>

              <button
                onClick={() => {
                  setIsProfileOpen(false);
                  alert("Logged out successfully!");
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 transition-colors mt-0.5"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
