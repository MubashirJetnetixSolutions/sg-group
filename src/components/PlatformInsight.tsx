"use client";

import React from "react";
import { MoreHorizontal } from "lucide-react";

interface Platform {
  name: string;
  percentage: number;
  icon: React.ReactNode;
}

export default function PlatformInsight() {
  const platforms: Platform[] = [
    {
      name: "Outlook Email",
      percentage: 65,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
          {/* Outlook envelope with 'O' */}
          <rect x="2" y="5" width="20" height="14" rx="2" fill="#0078D4" />
          <path d="M2 7l10 7 10-7" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="9" cy="12" r="3.5" fill="#005A9E" />
          <text x="9" y="14" textAnchor="middle" fill="#ffffff" fontSize="5" fontWeight="bold" fontFamily="sans-serif">
            O
          </text>
        </svg>
      ),
    },
    {
      name: "Lofty CRM",
      percentage: 45,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
          {/* dotloop circular badge */}
          <circle cx="12" cy="12" r="9" fill="#00A3E0" />
          <circle cx="12" cy="12" r="6" stroke="#ffffff" strokeWidth="1.2" strokeDasharray="2 2" />
          <text x="12" y="14" textAnchor="middle" fill="#ffffff" fontSize="4.5" fontWeight="bold" fontFamily="sans-serif">
            dl
          </text>
        </svg>
      ),
    },
    {
      name: "Microsoft Teams",
      percentage: 30,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
          {/* Teams icon */}
          <circle cx="15.5" cy="8.5" r="2.5" fill="#7B83EB" />
          <path d="M12.5 13c0-2 2-3 4-3s4 1 4 3v3h-8v-3z" fill="#7B83EB" />
          <rect x="4" y="8" width="9" height="11" rx="1.5" fill="#5059C9" />
          <text x="8.5" y="16" textAnchor="middle" fill="#ffffff" fontSize="7" fontWeight="bold" fontFamily="sans-serif">
            T
          </text>
        </svg>
      ),
    },
    {
      name: "Canva Marketing",
      percentage: 20,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
          {/* Canva gradient badge */}
          <defs>
            <linearGradient id="canva-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#00C4CC" />
              <stop offset="100%" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
          <rect x="3" y="3" width="18" height="18" rx="5" fill="url(#canva-grad)" />
          <path
            d="M15 9.5c-1-1-3-1-4 0-1.5 1.5-1.5 4 0 5.5 1 1 2.5 1 3.5 0"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      name: "Dotloop Transactions",
      percentage: 12,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
          {/* Lofty geometric angular mark */}
          <path d="M6 18L10 6l4 4-2 8z" fill="#00AEEF" />
          <path d="M11 18l3-7 4 4-1.5 3z" fill="#0072CE" />
        </svg>
      ),
    },
  ];

  return (
    <div className="bg-white rounded-[32px] p-6 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-[15px] font-bold text-slate-900 tracking-tight">
          Platform Insight
        </h3>
        <button
          className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors"
          title="Platform settings"
        >
          <MoreHorizontal className="w-4 h-4 stroke-[2]" />
        </button>
      </div>

      {/* Platform List */}
      <div className="flex flex-col gap-4">
        {platforms.map((platform) => (
          <div key={platform.name} className="flex items-center gap-3">
            {/* Dark Rounded Platform Icon */}
            <div className="w-8 h-8 rounded-xl bg-gradient-to-t from-[#1E293B] to-[#4E678D] flex items-center justify-center shrink-0 shadow-sm">
              {platform.icon}
            </div>

            {/* Platform Details & Progress Bar */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[12px] font-semibold text-slate-800 truncate">
                  {platform.name}
                </span>
                <span className="text-[12px] font-bold text-slate-600 ml-2">
                  {platform.percentage}%
                </span>
              </div>

              {/* Progress track with dark slate fill */}
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-t from-[#1E293B] to-[#4E678D] rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${platform.percentage}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
