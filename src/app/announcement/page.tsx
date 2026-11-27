"use client";

import React from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { Megaphone, Pin, Heart, MessageCircle, Share2, Sparkles } from "lucide-react";

interface Announcement {
  id: string;
  title: string;
  author: string;
  authorRole: string;
  date: string;
  content: string;
  likes: number;
  comments: number;
  isPinned?: boolean;
  tag: string;
}

const announcements: Announcement[] = [
  {
    id: "1",
    title: "Q4 Talent Growth Milestones & All-Hands Meeting",
    author: "Alexandra Vance",
    authorRole: "Head of Talent Acquisition",
    date: "Today, 9:00 AM",
    content:
      "Team, we have achieved a 24% week-over-week increase in qualified applicants across Web Development, Product Design, and Data Analytics! Join us this Friday at 3:00 PM for our global recruitment sync and Q1 planning preview.",
    likes: 42,
    comments: 8,
    isPinned: true,
    tag: "Milestone",
  },
  {
    id: "2",
    title: "Updated Remote Work & Flexible Interviewing Policy",
    author: "Elena Rostova",
    authorRole: "Talent Operations Lead",
    date: "Nov 22, 2026",
    content:
      "All recruitment team members and hiring managers can now utilize our automated scheduling tool with automatic timezone alignment for global candidates. Please ensure your calendar links are updated in SC Group portal.",
    likes: 29,
    comments: 5,
    tag: "Operations",
  },
  {
    id: "3",
    title: "New AI Candidate Screening Integration is Live",
    author: "Marcus Sterling",
    authorRole: "Lead Technical Recruiter",
    date: "Nov 20, 2026",
    content:
      "We have integrated automated technical code evaluations for Mobile Developer and Web Developer applicants. Candidate scorecards will now populate automatically in the Hiring Pipeline table.",
    likes: 35,
    comments: 12,
    tag: "Tech Update",
  },
];

export default function AnnouncementPage() {
  return (
    <div className="min-h-screen bg-[#EDF2F7] flex p-3 md:p-5 select-none font-sans">
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0 px-2 md:px-5">
        <Header
          title="Announcements & Broadcasts"
          subtitle="Stay updated with company-wide recruitment directives, achievements, and notices"
        />

        <div className="max-w-4xl flex flex-col gap-5">
          {announcements.map((post) => (
            <div
              key={post.id}
              className={`bg-white rounded-[32px] p-6 md:p-7 shadow-sm border transition-all hover:shadow-md ${
                post.isPinned ? "border-indigo-100 ring-2 ring-indigo-50" : "border-slate-100"
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`text-[11px] font-bold px-3 py-1 rounded-full ${
                      post.isPinned
                        ? "bg-slate-900 text-white flex items-center gap-1"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {post.isPinned && <Pin className="w-3 h-3 fill-white" />}
                    {post.tag}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">
                    {post.date}
                  </span>
                </div>
              </div>

              <h3 className="text-lg font-bold text-slate-900 mb-3">
                {post.title}
              </h3>

              <p className="text-xs text-slate-600 leading-relaxed mb-6">
                {post.content}
              </p>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-900 text-white font-bold text-xs flex items-center justify-center">
                    {post.author.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <h5 className="font-bold text-xs text-slate-800">
                      {post.author}
                    </h5>
                    <span className="text-[10px] text-slate-400">
                      {post.authorRole}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-slate-400 text-xs">
                  <button className="flex items-center gap-1 hover:text-rose-500 transition-colors">
                    <Heart className="w-4 h-4" />
                    <span>{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-1 hover:text-indigo-600 transition-colors">
                    <MessageCircle className="w-4 h-4" />
                    <span>{post.comments}</span>
                  </button>
                  <button className="p-1.5 hover:text-slate-700 rounded-lg hover:bg-slate-50 transition-colors">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
