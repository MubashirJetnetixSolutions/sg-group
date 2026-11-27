"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import {
  Search,
  ChevronDown,
  Pencil,
  Trash2,
  Plus,
  X,
  Award,
} from "lucide-react";

// Dynamically import ReactApexChart to prevent SSR window errors
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

type InsightTab = "insights" | "awards";

export default function ElevatedInsightPage() {
  const [activeTab, setActiveTab] = useState<InsightTab>("insights");
  const [agentSearch, setAgentSearch] = useState("");
  const [officeFilter, setOfficeFilter] = useState("All Offices");
  const [awardOffice, setAwardOffice] = useState<
    "Augusta" | "Rockaway" | "Stroudsburg"
  >("Augusta");
  const [newAwardTitle, setNewAwardTitle] = useState("");
  const [awardTitles, setAwardTitles] = useState([
    "Highest Volume",
    "Most Units",
    "Rookie of the Year",
    "Agent of the Year",
    "Team of the Year",
    "Five Star Agent",
    "Giving Award",
    "Test",
  ]);

  const handleAddAwardTitle = () => {
    const trimmed = newAwardTitle.trim();
    if (!trimmed) return;
    setAwardTitles((prev) => [...prev, trimmed]);
    setNewAwardTitle("");
  };

  const handleDeleteAwardTitle = (index: number) => {
    setAwardTitles((prev) => prev.filter((_, i) => i !== index));
  };

  // ApexCharts Configurations (Image 1)
  const volumeChartOptions: any = {
    chart: {
      type: "bar",
      toolbar: { show: false },
      fontFamily: "inherit",
    },
    colors: ["#0F172A", "#94A3B8"],
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "48%",
        borderRadius: 2,
      },
    },
    dataLabels: { enabled: false },
    stroke: { show: true, width: 2, colors: ["transparent"] },
    xaxis: {
      categories: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ],
      labels: {
        style: { colors: "#64748B", fontSize: "11px", fontWeight: 600 },
      },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      min: 0,
      max: 360,
      tickAmount: 4,
      labels: {
        style: { colors: "#94A3B8", fontSize: "11px", fontWeight: 600 },
        formatter: (val: number) => `${val}`,
      },
    },
    grid: {
      borderColor: "#F1F5F9",
      strokeDashArray: 3,
    },
    legend: {
      position: "bottom",
      horizontalAlign: "center",
      fontSize: "11px",
      fontWeight: 700,
      labels: { colors: "#475569" },
      markers: { shape: "square", size: 6 },
    },
    tooltip: {
      theme: "light",
      y: {
        formatter: (val: number) => `$${val}M Volume`,
      },
    },
  };

  const volumeSeries = [
    {
      name: "Closed",
      data: [55, 80, 90, 100, 105, 80, 160, 340, 65, 210, 280, 160],
    },
    {
      name: "Pending",
      data: [8, 10, 8, 10, 12, 18, 14, 20, 12, 18, 24, 15],
    },
  ];

  const unitsChartOptions: any = {
    chart: {
      type: "bar",
      toolbar: { show: false },
      fontFamily: "inherit",
    },
    colors: ["#0F172A", "#94A3B8"],
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "40%",
        borderRadius: 2,
      },
    },
    dataLabels: { enabled: false },
    stroke: { show: true, width: 2, colors: ["transparent"] },
    xaxis: {
      categories: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ],
      labels: {
        style: { colors: "#64748B", fontSize: "11px", fontWeight: 600 },
      },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      min: 0,
      max: 12,
      tickAmount: 4,
      labels: {
        style: { colors: "#94A3B8", fontSize: "11px", fontWeight: 600 },
        formatter: (val: number) => `${val}`,
      },
    },
    grid: {
      borderColor: "#F1F5F9",
      strokeDashArray: 3,
    },
    legend: {
      position: "bottom",
      horizontalAlign: "center",
      fontSize: "11px",
      fontWeight: 700,
      labels: { colors: "#475569" },
      markers: { shape: "square", size: 6 },
    },
    tooltip: {
      theme: "light",
      y: {
        formatter: (val: number) => `${val} Units`,
      },
    },
  };

  const unitsSeries = [
    {
      name: "Closed",
      data: [10, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    },
    {
      name: "Pending",
      data: [4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    },
  ];

  // Team Leaderboard Data (Image 1)
  const leaderboardAgents = [
    {
      rank: 1,
      name: "Carly Restrepo",
      office: "Augusta",
      volume: "$10,398,000",
      units: 35,
      volProgressText: "$10,398,000 / $20,000,000",
      volPercent: 52,
      unitProgressText: "35 / 200 units",
      unitPercent: 17.5,
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    },
    {
      rank: 2,
      name: "Gretchen Torres",
      office: "Augusta",
      volume: "$2,000",
      units: 1,
      volProgressText: "$2,000 / $100,000",
      volPercent: 2,
      unitProgressText: "1 / 20 units",
      unitPercent: 5,
      avatar:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    },
    {
      rank: 3,
      name: "Antoinette Codrington",
      office: "Stroudsburg",
      volume: "$0",
      units: 0,
      volProgressText: "$0 / $0",
      volPercent: 0,
      unitProgressText: "0 / 0 units",
      unitPercent: 0,
      avatar:
        "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=200&q=80",
    },
  ];

  const filteredLeaderboard = leaderboardAgents.filter((a) => {
    const matchesSearch = a.name
      .toLowerCase()
      .includes(agentSearch.toLowerCase());
    const matchesOffice =
      officeFilter === "All Offices" || a.office === officeFilter;
    return matchesSearch && matchesOffice;
  });

  // Top Performing Agents (Image 2)
  const topPerformingAgents = [
    {
      rank: 1,
      name: "Gretchen Torres",
      avatar:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    },
    {
      rank: 2,
      name: "Victoria Dipaolo-Castelonia",
      avatar:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
    },
    {
      rank: 3,
      name: "Carly Restrepo",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    },
  ];

  return (
    <div className="min-h-screen bg-[#EDF2F7] flex p-3 md:p-5 select-none font-sans">
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0 px-2 md:px-5">
        {/* Top Header with 2026 Year pill */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <Header
              title="ELEVATED INSIGHT"
              subtitle="Track goals, monitor progress, and celebrate achievements"
            />
          </div>
          <span className="mt-4 bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white font-black text-xs px-4 py-1.5 rounded-full shadow-xs shrink-0">
            2026
          </span>
        </div>

        {/* BRAND GOALS Card (Consistent across Insights & Awards) */}
        <div className="bg-white rounded-[32px] p-6 md:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 mb-6">
          <div className="flex items-center justify-between mb-6 pb-2 border-b border-slate-100">
            <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
              BRAND GOALS
            </h4>
            <div className="flex items-center gap-2">
              <button className="px-4 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-all">
                Edit
              </button>
              <button className="px-4 py-1.5 rounded-xl bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold shadow-xs transition-all active:scale-95">
                Add
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Total Volume */}
            <div>
              <span className="text-[11px] font-black text-slate-800 uppercase tracking-wider block mb-3">
                TOTAL VOLUME
              </span>

              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-slate-400 font-bold uppercase text-[10px]">
                      CLOSED
                    </span>
                    <span className="font-mono font-bold text-slate-800 text-xs">
                      $63,810,550 / 100,000,000
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-slate-800 rounded-full"
                      style={{ width: "63.8%" }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-slate-400 font-bold uppercase text-[10px]">
                      PENDING
                    </span>
                    <span className="font-mono font-bold text-slate-600 text-xs">
                      $1,000,000
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-slate-400 rounded-full"
                      style={{ width: "1%" }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Total Units */}
            <div>
              <span className="text-[11px] font-black text-slate-800 uppercase tracking-wider block mb-3">
                TOTAL UNITS
              </span>

              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-slate-400 font-bold uppercase text-[10px]">
                      CLOSED
                    </span>
                    <span className="font-mono font-bold text-slate-800 text-xs">
                      200 / 250
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-slate-800 rounded-full"
                      style={{ width: "80%" }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-slate-400 font-bold uppercase text-[10px]">
                      PENDING
                    </span>
                    <span className="font-mono font-bold text-slate-600 text-xs">
                      20
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-slate-400 rounded-full"
                      style={{ width: "8%" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sub-tabs: INSIGHTS & AWARDS */}
        <div className="bg-white rounded-2xl p-2 mb-6 shadow-sm border border-slate-100 flex items-center gap-2">
          <button
            onClick={() => setActiveTab("insights")}
            className={`flex-1 py-2.5 rounded-xl text-xs font-black tracking-wider transition-all uppercase text-center ${
              activeTab === "insights"
                ? "bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            INSIGHTS
          </button>
          <button
            onClick={() => setActiveTab("awards")}
            className={`flex-1 py-2.5 rounded-xl text-xs font-black tracking-wider transition-all uppercase text-center ${
              activeTab === "awards"
                ? "bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            AWARDS
          </button>
        </div>

        {/* ========================================================
            TAB 1: INSIGHTS (Mockup Image 1)
        ======================================================== */}
        {activeTab === "insights" && (
          <div className="space-y-6 animate-fadeIn">
            {/* Two ApexCharts side by side */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Chart 1: Monthly Volume Performance */}
              <div className="bg-white rounded-[32px] p-6 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 flex flex-col justify-between">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                    MONTHLY VOLUME PERFORMANCE
                  </h4>
                  <button className="p-1.5 rounded-xl border border-slate-200 text-slate-400 hover:text-slate-800 hover:bg-slate-50">
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="w-full min-h-[300px]">
                  <Chart
                    options={volumeChartOptions}
                    series={volumeSeries}
                    type="bar"
                    height={300}
                  />
                </div>
              </div>

              {/* Chart 2: Monthly Units Performance */}
              <div className="bg-white rounded-[32px] p-6 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 flex flex-col justify-between">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                    MONTHLY UNITS PERFORMANCE
                  </h4>
                  <button className="p-1.5 rounded-xl border border-slate-200 text-slate-400 hover:text-slate-800 hover:bg-slate-50">
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="w-full min-h-[300px]">
                  <Chart
                    options={unitsChartOptions}
                    series={unitsSeries}
                    type="bar"
                    height={300}
                  />
                </div>
              </div>
            </div>

            {/* Leaderboards */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left: ZILLOW PREFERRED LEADERBOARD */}
              <div className="lg:col-span-4 bg-white rounded-[32px] p-6 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6 pb-2 border-b border-slate-100">
                    <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                      ZILLOW PREFERRED LEADERBOARD
                    </h4>
                    <button className="px-3 py-1 rounded-xl border border-slate-200 text-[11px] font-bold text-slate-700 hover:bg-slate-50">
                      + Add
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-black text-slate-400">
                        # 1
                      </span>
                      <img
                        src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80"
                        alt="Gretchen Torres"
                        className="w-8 h-8 rounded-full object-cover border border-slate-200"
                      />
                      <span className="text-xs font-black text-slate-800">
                        Gretchen Torres
                      </span>
                    </div>

                    <button className="text-slate-400 hover:text-slate-600 p-1">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Right: TEAM LEADERBOARD */}
              <div className="lg:col-span-8 bg-white rounded-[32px] p-6 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-2 border-b border-slate-100">
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                    TEAM LEADERBOARD
                  </h4>

                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={agentSearch}
                        onChange={(e) => setAgentSearch(e.target.value)}
                        placeholder="Search agent..."
                        className="bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-700 focus:outline-none focus:border-slate-400"
                      />
                    </div>

                    <div className="relative">
                      <select
                        value={officeFilter}
                        onChange={(e) => setOfficeFilter(e.target.value)}
                        className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-700 pr-7 appearance-none focus:outline-none"
                      >
                        <option value="All Offices">All Offices</option>
                        <option value="Augusta">Augusta</option>
                        <option value="Rockaway">Rockaway</option>
                        <option value="Stroudsburg">Stroudsburg</option>
                      </select>
                      <ChevronDown className="w-3 h-3 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase text-[10px]">
                        <th className="pb-3 pl-2">#</th>
                        <th className="pb-3">AGENT</th>
                        <th className="pb-3">VOLUME ▼</th>
                        <th className="pb-3">UNITS</th>
                        <th className="pb-3 pr-2">PROGRESS</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredLeaderboard.map((agent) => (
                        <tr
                          key={agent.rank}
                          className="hover:bg-slate-50/70 transition-colors"
                        >
                          <td className="py-4 pl-2 font-black text-slate-400">
                            {agent.rank}
                          </td>
                          <td className="py-4">
                            <div className="flex items-center gap-2.5">
                              <img
                                src={agent.avatar}
                                alt={agent.name}
                                className="w-8 h-8 rounded-full object-cover border border-slate-200"
                              />
                              <span className="font-black text-slate-900">
                                {agent.name}
                              </span>
                            </div>
                          </td>
                          <td className="py-4 font-mono font-bold text-slate-900">
                            {agent.volume}
                          </td>
                          <td className="py-4 font-mono font-bold text-slate-700">
                            {agent.units}
                          </td>
                          <td className="py-4 pr-2">
                            <div className="space-y-1.5 min-w-[200px]">
                              <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                                <span>{agent.volProgressText}</span>
                                <span>{agent.volPercent}%</span>
                              </div>
                              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-slate-800 rounded-full"
                                  style={{ width: `${agent.volPercent}%` }}
                                />
                              </div>
                              <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                                <span>{agent.unitProgressText}</span>
                                <span>{agent.unitPercent}%</span>
                              </div>
                              <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-slate-400 rounded-full"
                                  style={{ width: `${agent.unitPercent}%` }}
                                />
                              </div>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            TAB 2: AWARDS (Mockup Image 2)
        ======================================================== */}
        {activeTab === "awards" && (
          <div className="space-y-6 animate-fadeIn">
            {/* Top Split: COMPANY AWARDS + MANAGE AWARD TITLES */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left: COMPANY AWARDS */}
              <div className="lg:col-span-4 bg-white rounded-[32px] p-6 md:p-7 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 flex flex-col">
                <div className="flex items-center justify-between mb-8">
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                    COMPANY AWARDS
                  </h4>
                  <button className="px-3.5 py-1 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50">
                    Edit
                  </button>
                </div>

                <div className="flex-1 flex flex-col items-center justify-center py-6 text-center">
                  {/* Coldwell Banker Crest Seal */}
                  <div className="w-20 h-20 rounded-full bg-[#0B2545] text-white flex flex-col items-center justify-center shadow-lg border-4 border-double border-slate-200 mb-4">
                    <span className="text-[8px] font-bold tracking-widest uppercase text-slate-300">
                      CB★
                    </span>
                    <span className="text-lg font-black leading-none">CB</span>
                    <span className="text-[7px] font-bold tracking-wider uppercase text-slate-300 mt-0.5">
                      PREMIER
                    </span>
                  </div>
                  <h5 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                    INTERNATIONAL PRESIDENT&apos;S PREMIER
                  </h5>
                </div>
              </div>

              {/* Right: MANAGE AWARD TITLES */}
              <div className="lg:col-span-8 bg-white rounded-[32px] p-6 md:p-7 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100">
                <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider mb-5">
                  MANAGE AWARD TITLES
                </h4>

                {/* Add Award Input */}
                <div className="flex items-center gap-2.5 mb-6">
                  <input
                    type="text"
                    value={newAwardTitle}
                    onChange={(e) => setNewAwardTitle(e.target.value)}
                    onKeyDown={(e) =>
                      e.key === "Enter" && handleAddAwardTitle()
                    }
                    placeholder="Enter new award title"
                    className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs text-slate-800 focus:outline-none focus:border-slate-400"
                  />
                  <button
                    onClick={handleAddAwardTitle}
                    className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-sm transition-all active:scale-95 shrink-0"
                  >
                    Add Award
                  </button>
                </div>

                {/* Titles List */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase text-[10px]">
                        <th className="pb-2.5 pl-2">Title</th>
                        <th className="pb-2.5 pr-2 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {awardTitles.map((title, idx) => (
                        <tr
                          key={idx}
                          className="hover:bg-slate-50/70 transition-colors"
                        >
                          <td className="py-3 pl-2 font-bold text-slate-800">
                            {title}
                          </td>
                          <td className="py-3 pr-2 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button
                                className="w-8 h-8 rounded-xl border border-slate-200/90 bg-white flex items-center justify-center text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-all shadow-2xs"
                                title="Edit"
                              >
                                <Pencil className="w-3.5 h-3.5 stroke-[1.8]" />
                              </button>
                              <button
                                onClick={() => handleDeleteAwardTitle(idx)}
                                className="w-8 h-8 rounded-xl border border-slate-200/90 bg-white flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-all shadow-2xs"
                                title="Delete"
                              >
                                <Trash2 className="w-3.5 h-3.5 stroke-[1.8]" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Bottom Section: Office Pills, Assigned Awards, Top Performing Agents & Teams */}
            <div className="bg-white rounded-[32px] p-6 md:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 space-y-8">
              {/* Office Filter Tabs */}
              <div className="flex items-center gap-2">
                {(["Augusta", "Rockaway", "Stroudsburg"] as const).map(
                  (office) => (
                    <button
                      key={office}
                      onClick={() => setAwardOffice(office)}
                      className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        awardOffice === office
                          ? "bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white shadow-sm"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {office}
                    </button>
                  )
                )}
              </div>

              {/* ASSIGNED AWARDS */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                    ASSIGNED AWARDS ({awardOffice})
                  </h4>
                  <button className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm transition-all active:scale-95">
                    <Plus className="w-3.5 h-3.5" />
                    <span>Assign Award</span>
                  </button>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200/80 bg-slate-50/40 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80"
                      alt="Simon Vassalo"
                      className="w-10 h-10 rounded-full object-cover border border-slate-200"
                    />
                    <div>
                      <span className="text-xs font-black text-slate-900 uppercase block">
                        SIMON VASSALO
                      </span>
                      <span className="inline-block text-[10px] font-bold text-slate-600 bg-slate-200/70 px-2 py-0.5 rounded-md mt-0.5">
                        Most Units
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      className="w-8 h-8 rounded-xl border border-slate-200/90 bg-white flex items-center justify-center text-slate-400 hover:text-slate-800 hover:bg-slate-50"
                      title="Edit"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      className="w-8 h-8 rounded-xl border border-slate-200/90 bg-white flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* TOP PERFORMING AGENTS */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                    TOP PERFORMING AGENTS
                  </h4>
                  <button className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm transition-all active:scale-95">
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Agent</span>
                  </button>
                </div>

                <div className="space-y-2.5">
                  {topPerformingAgents.map((agent) => (
                    <div
                      key={agent.rank}
                      className="p-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/40 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-black text-slate-400 w-6">
                          #{agent.rank}
                        </span>
                        <img
                          src={agent.avatar}
                          alt={agent.name}
                          className="w-8 h-8 rounded-full object-cover border border-slate-200"
                        />
                        <span className="text-xs font-black text-slate-900">
                          {agent.name}
                        </span>
                      </div>

                      <button className="text-slate-400 hover:text-rose-600 p-1">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* TOP PERFORMING TEAMS */}
              <div>
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                    TOP PERFORMING TEAMS
                  </h4>
                  <button className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm transition-all active:scale-95">
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Team</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
