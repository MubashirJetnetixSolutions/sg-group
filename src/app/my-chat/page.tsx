"use client";

import React, { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { Sparkles, Send, Bot, User, HelpCircle, FileText, CheckCircle2 } from "lucide-react";

export default function MyChatPage() {
  const [messages, setMessages] = useState([
    {
      sender: "AI",
      text: "Hello Alexandra! I am SC Group's AI Talent Assistant. How can I assist you with your hiring pipeline, candidate interviews, or requisitions today?",
      time: "9:00 AM",
    },
  ]);
  const [inputVal, setInputVal] = useState("");

  const quickPrompts = [
    "Summarize today's hiring pipeline",
    "Prepare interview questions for Hubert Gregory",
    "Draft job offer letter for Mobile Developer",
    "Check background screening backlog",
  ];

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputVal;
    if (!text.trim()) return;

    const userMsg = { sender: "User", text, time: "Just now" };
    setMessages((prev) => [...prev, userMsg]);
    setInputVal("");

    setTimeout(() => {
      let reply = "I am analyzing the latest SC Group candidate records.";
      if (text.includes("pipeline")) {
        reply =
          "Currently, you have 120 total applicants in your pipeline. Web Developer leads with 30 applications (2 in onboarding), while UI Designer has 52 applicants in screening. Overall conversion rate is up 24% vs last week!";
      } else if (text.includes("Hubert")) {
        reply =
          "For Hubert Gregory (Analyst applicant), here are 3 recommended questions: 1) Can you walk us through a time-series forecast you built from scratch? 2) How do you handle missing values in real-time pipelines? 3) What SQL performance optimizations do you prioritize?";
      } else if (text.includes("offer")) {
        reply =
          "Offer letter template generated: Base salary $135k + $15k sign-on bonus + SC Group equity package. Would you like me to send it to Marcus Sterling for review?";
      } else {
        reply =
          "Understood! I've updated the talent pipeline database and logged your notes to Alexandra's agenda.";
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: "AI",
          text: reply,
          time: "Just now",
        },
      ]);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#EDF2F7] flex p-3 md:p-5 select-none font-sans">
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0 px-2 md:px-5">
        <Header
          title="My Chat & AI Assistant"
          subtitle="Ask questions, draft candidate communications, and summarize hiring metrics"
        />

        <div className="flex-1 bg-white rounded-[32px] shadow-sm border border-slate-100 flex flex-col overflow-hidden min-h-[580px]">
          {/* Quick Prompts Bar */}
          <div className="p-4 bg-slate-50/70 border-b border-slate-100 flex items-center gap-2 overflow-x-auto">
            <span className="text-xs font-bold text-slate-400 shrink-0 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
              Suggested:
            </span>
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => handleSend(prompt)}
                className="px-3 py-1.5 rounded-full bg-white border border-slate-200/80 text-xs font-semibold text-slate-700 hover:bg-slate-900 hover:text-white transition-all shrink-0"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Conversation history */}
          <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex gap-3 max-w-2xl ${
                  m.sender === "User" ? "ml-auto flex-row-reverse" : ""
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 text-white shadow-xs ${
                    m.sender === "User" ? "bg-slate-900" : "bg-indigo-600"
                  }`}
                >
                  {m.sender === "User" ? (
                    <User className="w-4 h-4" />
                  ) : (
                    <Bot className="w-4 h-4" />
                  )}
                </div>
                <div
                  className={`p-4 rounded-3xl text-xs leading-relaxed ${
                    m.sender === "User"
                      ? "bg-slate-900 text-white rounded-tr-xs"
                      : "bg-[#F1F5F9] text-slate-800 rounded-tl-xs"
                  }`}
                >
                  <p>{m.text}</p>
                  <span
                    className={`text-[10px] mt-2 block ${
                      m.sender === "User" ? "text-slate-400" : "text-slate-400"
                    }`}
                  >
                    {m.time}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Input field */}
          <div className="p-4 bg-white border-t border-slate-100 flex items-center gap-3">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask SC Group AI Copilot anything about recruitment..."
              className="flex-1 bg-slate-50 border border-slate-200/70 rounded-2xl px-5 py-3 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
            />
            <button
              onClick={() => handleSend()}
              className="bg-slate-900 text-white px-5 py-3 rounded-2xl text-xs font-bold hover:bg-slate-800 transition-all shadow-sm flex items-center gap-2 active:scale-95"
            >
              <span>Send</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
