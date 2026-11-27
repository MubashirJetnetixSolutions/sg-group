"use client";

import React from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { GraduationCap, PlayCircle, BookOpen, Award, CheckCircle, Clock } from "lucide-react";

interface Course {
  id: string;
  title: string;
  category: string;
  progress: number;
  duration: string;
  modules: number;
  instructor: string;
}

const courses: Course[] = [
  {
    id: "1",
    title: "Structured Behavioral Interviewing Mastery",
    category: "Interview Techniques",
    progress: 85,
    duration: "2h 30m",
    modules: 6,
    instructor: "Dr. Karen Mitchell",
  },
  {
    id: "2",
    title: "SC Group Engineering Hiring Standards 2026",
    category: "Technical Screening",
    progress: 100,
    duration: "1h 45m",
    modules: 4,
    instructor: "Marcus Sterling",
  },
  {
    id: "3",
    title: "Diversity, Equity & Unconscious Bias in Recruiting",
    category: "Compliance & Culture",
    progress: 60,
    duration: "3h 15m",
    modules: 8,
    instructor: "Alexandra Vance",
  },
  {
    id: "4",
    title: "Executive Compensation & Negotiation Strategy",
    category: "Leadership",
    progress: 30,
    duration: "4h 00m",
    modules: 10,
    instructor: "David Vance",
  },
];

export default function TrainingCenterPage() {
  return (
    <div className="min-h-screen bg-[#EDF2F7] flex p-3 md:p-5 select-none font-sans">
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0 px-2 md:px-5">
        <Header
          title="Training Center"
          subtitle="Certification programs, hiring frameworks, and interviewer onboarding modules"
        />

        {/* Featured Hero Card */}
        <div className="bg-gradient-to-r from-slate-900 to-indigo-950 rounded-[32px] p-7 text-white mb-6 shadow-md relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-xl">
            <span className="inline-block bg-indigo-500/30 text-indigo-200 text-[11px] font-bold px-3 py-1 rounded-full mb-3 backdrop-blur-md">
              Recommended for Alexandra
            </span>
            <h2 className="text-xl md:text-2xl font-bold tracking-tight mb-2">
              Advanced Candidate Assessment & AI Sourcing
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              Learn how to leverage algorithmic sourcing, reduce interview bias, and accelerate executive hiring velocity.
            </p>
            <button className="flex items-center gap-2 bg-white text-slate-900 text-xs font-bold px-5 py-2.5 rounded-2xl hover:bg-slate-100 transition-all shadow-sm">
              <PlayCircle className="w-4 h-4 fill-slate-900 text-white" />
              Resume Learning (Module 4)
            </button>
          </div>

          <div className="w-32 h-32 rounded-3xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shrink-0">
            <GraduationCap className="w-16 h-16 text-indigo-300" />
          </div>
        </div>

        {/* Course Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-md transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-semibold bg-slate-100 text-slate-700 px-3 py-1 rounded-full">
                    {course.category}
                  </span>
                  <div className="flex items-center gap-1 text-slate-400 text-xs font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{course.duration}</span>
                  </div>
                </div>

                <h3 className="text-base font-bold text-slate-900 mb-2">
                  {course.title}
                </h3>
                <span className="text-xs text-slate-400 block mb-4">
                  Instructor: {course.instructor} • {course.modules} Modules
                </span>
              </div>

              <div>
                {/* Progress bar */}
                <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                  <span className="text-slate-500">Progress</span>
                  <span className={course.progress === 100 ? "text-emerald-600" : "text-slate-900"}>
                    {course.progress}%
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-4">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      course.progress === 100 ? "bg-emerald-500" : "bg-slate-900"
                    }`}
                    style={{ width: `${course.progress}%` }}
                  />
                </div>

                <button
                  className={`w-full py-2.5 rounded-2xl text-xs font-bold transition-all ${
                    course.progress === 100
                      ? "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      : "bg-slate-900 text-white hover:bg-slate-800"
                  }`}
                >
                  {course.progress === 100 ? "Review Certificate" : "Continue Course"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
