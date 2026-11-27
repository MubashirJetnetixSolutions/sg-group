"use client";

import React, { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { Sparkles, MapPin, DollarSign, Users, Clock, Bookmark, ArrowUpRight } from "lucide-react";

interface Listing {
  id: string;
  title: string;
  department: string;
  salary: string;
  location: string;
  type: string;
  applicants: number;
  badge: "VIP Exclusive" | "Executive" | "Hot Opportunity";
  posted: string;
  tags: string[];
}

const listings: Listing[] = [
  {
    id: "1",
    title: "Senior Lead Fullstack Architect",
    department: "Core Engineering",
    salary: "$165k - $210k / yr",
    location: "San Francisco, CA (Hybrid)",
    type: "Full-Time",
    applicants: 34,
    badge: "VIP Exclusive",
    posted: "2 days ago",
    tags: ["React 19", "Next.js", "Node.js", "System Design"],
  },
  {
    id: "2",
    title: "Principal UX Research Director",
    department: "Design Strategy",
    salary: "$150k - $190k / yr",
    location: "New York, NY (Remote)",
    type: "Full-Time",
    applicants: 19,
    badge: "Executive",
    posted: "5 days ago",
    tags: ["User Research", "Design Systems", "Prototyping"],
  },
  {
    id: "3",
    title: "Staff AI & Machine Learning Scientist",
    department: "AI Research",
    salary: "$190k - $250k / yr",
    location: "Austin, TX (Onsite)",
    type: "Full-Time",
    applicants: 42,
    badge: "Hot Opportunity",
    posted: "1 day ago",
    tags: ["PyTorch", "LLMs", "RAG Architecture", "Python"],
  },
  {
    id: "4",
    title: "VP of Strategic Talent Acquisition",
    department: "People & Culture",
    salary: "$175k - $225k / yr",
    location: "Chicago, IL (Hybrid)",
    type: "Executive",
    applicants: 11,
    badge: "Executive",
    posted: "3 days ago",
    tags: ["Leadership", "Global Hiring", "Executive Search"],
  },
];

export default function ExclusiveListingPage() {
  const [bookmarked, setBookmarked] = useState<Record<string, boolean>>({});

  const toggleBookmark = (id: string) => {
    setBookmarked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen bg-[#EDF2F7] flex p-3 md:p-5 select-none font-sans">
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0 px-2 md:px-5">
        <Header
          title="Exclusive Listings"
          subtitle="Priority executive roles and highly confidential talent requisitions"
        />

        {/* Listings Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {listings.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-md transition-all group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`text-[11px] font-bold px-3 py-1 rounded-full ${
                      item.badge === "VIP Exclusive"
                        ? "bg-purple-100 text-purple-700"
                        : item.badge === "Executive"
                        ? "bg-slate-900 text-white"
                        : "bg-rose-100 text-rose-700"
                    }`}
                  >
                    {item.badge}
                  </span>
                  <button
                    onClick={() => toggleBookmark(item.id)}
                    className={`p-2 rounded-xl transition-colors ${
                      bookmarked[item.id]
                        ? "text-rose-500 bg-rose-50"
                        : "text-slate-400 hover:text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <Bookmark className="w-4 h-4 fill-current" />
                  </button>
                </div>

                <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                  {item.title}
                </h3>
                <span className="text-xs text-slate-400 font-semibold block mb-4">
                  {item.department}
                </span>

                <div className="grid grid-cols-2 gap-2.5 text-xs text-slate-600 mb-5">
                  <div className="flex items-center gap-1.5">
                    <DollarSign className="w-3.5 h-3.5 text-slate-400" />
                    <span>{item.salary}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{item.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                    <span>{item.applicants} Candidates</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{item.posted}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-medium bg-slate-50 text-slate-600 px-2.5 py-1 rounded-xl"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-emerald-600">
                  Active Requisition
                </span>
                <button className="flex items-center gap-1.5 bg-slate-900 text-white text-xs font-bold px-4 py-2 rounded-2xl hover:bg-slate-800 transition-all shadow-sm">
                  View Pipeline
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
