"use client";

import React from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import MetricCards from "@/components/MetricCards";
import HiringPipeline from "@/components/HiringPipeline";
import PlatformInsight from "@/components/PlatformInsight";
import ApplicantsList from "@/components/ApplicantsList";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#EDF2F7] flex p-3 md:p-5 select-none font-sans">
      {/* Sleek Navigation Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 px-2 md:px-5">
        {/* Top Header */}
        <Header
          title="Good morning, Alexandra"
          subtitle="You have 3 meetings today"
        />

        {/* Dashboard Grid Canvas matching the exact mockup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left / Center Section: Metrics & Pipeline (approx 72% / 8.5 cols) */}
          <div className="lg:col-span-8 xl:col-span-8 flex flex-col gap-5">
            {/* Top 3 Metric Cards */}
            <MetricCards />

            {/* Hiring Pipeline funnel grid */}
            <HiringPipeline />
          </div>

          {/* Right Section: Platform Insight & Applicants (approx 28% / 3.5-4 cols) */}
          <div className="lg:col-span-4 xl:col-span-4 flex flex-col gap-5">
            {/* Platform Insight Card */}
            <PlatformInsight />

            {/* Applicants Card */}
            <ApplicantsList />
          </div>
        </div>
      </main>
    </div>
  );
}
