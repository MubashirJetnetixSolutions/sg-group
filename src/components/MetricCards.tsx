"use client";

import React from "react";
import { Users, MessageSquare, Award, ArrowUpRight, ArrowDownRight, Home, UserRoundCog, ActivitySquare, AreaChart } from "lucide-react";

export default function MetricCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
      {/* CARD 1: Total applicants */}
      <div className="bg-white border border-white/70 rounded-[30px] p-6 shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex flex-col justify-between relative overflow-hidden transition-all duration-200 hover:shadow-md">
        {/* Top Header */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[13px] font-semibold text-slate-800 tracking-tight">
              Total Buyers
            </span>
            <div className="text-slate-500">
              <Users className="w-4 h-4 stroke-[2]" />
            </div>
          </div>

          {/* Metric Value & Trend */}
          <div className="flex items-baseline gap-2 mb-6">
            <span className="text-[38px] font-extrabold text-slate-900 tracking-tight leading-none">
              +120
            </span>
            <div className="flex items-center gap-1.5 ml-1">
              <span className="inline-flex items-center gap-0.5 bg-[#D2F9E5] text-[#059669] text-[11px] font-bold px-2 py-0.5 rounded-full">
                <ArrowUpRight className="w-3 h-3 stroke-[2.5]" />
                24%
              </span>
              <span className="text-[11px] font-medium text-slate-400">
                vs last week
              </span>
            </div>
          </div>
        </div>

        {/* Custom Patterned Columns Chart */}
        <div className="h-32 flex items-end justify-between gap-2.5 pt-2 px-1">
          {/* Column 1 */}
          <div className="flex-1 flex flex-col justify-end gap-1.5 h-full">
            <div className="w-full h-14 bg-dots-pattern bg-[#4338CA]/30 rounded-2xl border border-indigo-200/50" />
            <div className="w-full h-8 rounded-2xl bg-gradient-to-t from-[#15123A] to-[#252157] shadow-sm" />
          </div>

          {/* Column 2 */}
          <div className="flex-1 flex flex-col justify-end gap-1.5 h-full">
            <div className="w-full h-10 bg-stripes-pattern bg-[#4F46E5]/30 rounded-2xl border border-indigo-200/40" />
            <div className="w-full h-10 bg-stripes-pattern bg-[#4F46E5]/40 rounded-2xl border border-indigo-200/50" />
            <div className="w-full h-12 rounded-2xl bg-gradient-to-t from-[#15123A] to-[#252157] shadow-sm" />
          </div>

          {/* Column 3 */}
          <div className="flex-1 flex flex-col justify-end gap-1.5 h-full">
            <div className="w-full h-12 bg-stripes-pattern bg-[#4F46E5]/30 rounded-2xl border border-indigo-200/40" />
            <div className="w-full h-10 rounded-2xl bg-gradient-to-t from-[#15123A] to-[#252157] shadow-sm" />
          </div>

          {/* Column 4 */}
          <div className="flex-1 flex flex-col justify-end gap-1.5 h-full">
            <div className="w-full h-12 bg-stripes-pattern bg-[#4F46E5]/35 rounded-2xl border border-indigo-200/40" />
            <div className="w-full h-14 rounded-2xl bg-gradient-to-t from-[#15123A] to-[#252157] shadow-sm" />
          </div>

          {/* Column 5 */}
          <div className="flex-1 flex flex-col justify-end gap-1.5 h-full">
            <div className="w-full h-14 bg-dots-pattern bg-[#4338CA]/30 rounded-2xl border border-indigo-200/50" />
            <div className="w-full h-9 bg-stripes-pattern bg-[#4F46E5]/30 rounded-2xl border border-indigo-200/40" />
            <div className="w-full h-10 rounded-2xl bg-gradient-to-t from-[#15123A] to-[#252157] shadow-sm" />
          </div>

          {/* Column 6 */}
          <div className="flex-1 flex flex-col justify-end gap-1.5 h-full">
            <div className="w-full h-16 bg-stripes-pattern bg-[#4F46E5]/35 rounded-2xl border border-indigo-200/40" />
            <div className="w-full h-11 rounded-2xl bg-gradient-to-t from-[#15123A] to-[#252157] shadow-sm" />
          </div>
        </div>
      </div>

      {/* CARD 2: Interviewed */}
      <div className="bg-white border border-white/70 rounded-[30px] p-6 shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex flex-col justify-between relative overflow-hidden transition-all duration-200 hover:shadow-md">
        {/* Top Header */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[13px] font-semibold text-slate-800 tracking-tight">
              Total Franchises
            </span>
            <div className="text-slate-500">
              <Home className="w-4 h-4 stroke-[2]" />
            </div>
          </div>

          {/* Metric Value & Trend */}
          <div className="flex items-baseline gap-2 mb-6">
            <span className="text-[38px] font-extrabold text-slate-900 tracking-tight leading-none">
              +24
            </span>
            <div className="flex items-center gap-1.5 ml-1">
              <span className="inline-flex items-center gap-0.5 bg-[#FDE2EC] text-[#BE185D] text-[11px] font-bold px-2 py-0.5 rounded-full">
                <ArrowDownRight className="w-3 h-3 stroke-[2.5]" />
                14%
              </span>
              <span className="text-[11px] font-medium text-slate-400">
                vs last week
              </span>
            </div>
          </div>
        </div>

        {/* Stepped Solid Gradient Bars */}
        <div className="h-32 flex items-end justify-between gap-2.5 pt-2 px-1">
          {/* Bar 1 */}
          <div className="flex-1 flex flex-col justify-end h-full">
            <div className="w-full h-8 rounded-2xl bg-gradient-to-t from-[#1E293B] to-[#405370] shadow-sm" />
          </div>
          {/* Bar 2 */}
          <div className="flex-1 flex flex-col justify-end h-full">
            <div className="w-full h-20 rounded-2xl bg-gradient-to-t from-[#1E293B] to-[#475C7E] shadow-sm" />
          </div>
          {/* Bar 3 */}
          <div className="flex-1 flex flex-col justify-end h-full">
            <div className="w-full h-11 rounded-2xl bg-gradient-to-t from-[#1E293B] to-[#405370] shadow-sm" />
          </div>
          {/* Bar 4 */}
          <div className="flex-1 flex flex-col justify-end h-full">
            <div className="w-full h-16 rounded-2xl bg-gradient-to-t from-[#1E293B] to-[#475C7E] shadow-sm" />
          </div>
          {/* Bar 5 */}
          <div className="flex-1 flex flex-col justify-end h-full">
            <div className="w-full h-28 rounded-2xl bg-gradient-to-t from-[#1E293B] to-[#4E678D] shadow-sm" />
          </div>
          {/* Bar 6 */}
          <div className="flex-1 flex flex-col justify-end h-full">
            <div className="w-full h-22 rounded-2xl bg-gradient-to-t from-[#1E293B] to-[#475C7E] shadow-sm" />
          </div>
        </div>
      </div>

      {/* CARD 3: Job offers */}
      <div className="bg-white border border-white/70 rounded-[30px] p-6 shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex flex-col justify-between relative overflow-hidden transition-all duration-200 hover:shadow-md">
        {/* Top Header */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[13px] font-semibold text-slate-800 tracking-tight">
              Active Po's in system
            </span>
            <div className="text-slate-500">
              <AreaChart className="w-4 h-4 stroke-[2]" />
            </div>
          </div>

          {/* Metric Value & Trend */}
          <div className="flex items-baseline gap-2 mb-6">
            <span className="text-[38px] font-extrabold text-slate-900 tracking-tight leading-none">
              +6
            </span>
            <div className="flex items-center gap-1.5 ml-1">
              <span className="inline-flex items-center gap-0.5 bg-[#D2F9E5] text-[#059669] text-[11px] font-bold px-2 py-0.5 rounded-full">
                <ArrowUpRight className="w-3 h-3 stroke-[2.5]" />
                30%
              </span>
              <span className="text-[11px] font-medium text-slate-400">
                vs last week
              </span>
            </div>
          </div>
        </div>

        {/* Textured Bars with diagonal stripes and plum/aubergine bases */}
        <div className="h-32 flex items-end justify-between gap-2.5 pt-2 px-1">
          {/* Bar 1 */}
          <div className="flex-1 flex flex-col justify-end gap-1.5 h-full">
            <div className="w-full h-7 bg-purple-stripes bg-[#701A75]/20 rounded-2xl border border-pink-200/50" />
            <div className="w-full h-9 rounded-2xl bg-gradient-to-t from-[#2E0B2E] to-[#4A154B] shadow-sm" />
          </div>

          {/* Bar 2 */}
          <div className="flex-1 flex flex-col justify-end gap-1.5 h-full">
            <div className="w-full h-9 rounded-2xl bg-gradient-to-t from-[#2E0B2E] to-[#4A154B] shadow-sm" />
          </div>

          {/* Bar 3 */}
          <div className="flex-1 flex flex-col justify-end gap-1.5 h-full">
            <div className="w-full h-11 bg-purple-stripes bg-[#701A75]/25 rounded-2xl border border-pink-200/50" />
            <div className="w-full h-9 rounded-2xl bg-gradient-to-t from-[#2E0B2E] to-[#4A154B] shadow-sm" />
          </div>

          {/* Bar 4 */}
          <div className="flex-1 flex flex-col justify-end gap-1.5 h-full">
            <div className="w-full h-8 bg-purple-stripes bg-[#701A75]/20 rounded-2xl border border-pink-200/50" />
            <div className="w-full h-9 rounded-2xl bg-gradient-to-t from-[#2E0B2E] to-[#4A154B] shadow-sm" />
          </div>

          {/* Bar 5 */}
          <div className="flex-1 flex flex-col justify-end gap-1.5 h-full">
            <div className="w-full h-14 bg-purple-stripes bg-[#701A75]/30 rounded-2xl border border-pink-200/60" />
            <div className="w-full h-9 rounded-2xl bg-gradient-to-t from-[#2E0B2E] to-[#4A154B] shadow-sm" />
          </div>

          {/* Bar 6 */}
          <div className="flex-1 flex flex-col justify-end gap-1.5 h-full">
            <div className="w-full h-18 bg-purple-stripes bg-[#701A75]/35 rounded-2xl border border-pink-200/60" />
            <div className="w-full h-10 rounded-2xl bg-gradient-to-t from-[#2E0B2E] to-[#4A154B] shadow-sm" />
          </div>
        </div>
      </div>
    </div>
  );
}
