"use client";

import React, { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { Send, Phone, Video, Search, Paperclip, CheckCheck, MoreVertical } from "lucide-react";

interface ChatThread {
  id: string;
  name: string;
  role: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
}

const chatThreads: ChatThread[] = [
  {
    id: "1",
    name: "Hubert Gregory",
    role: "Analyst Applicant",
    lastMessage: "Thank you for the interview slot! I'll prepare the financial models.",
    time: "10:42 AM",
    unread: 2,
    online: true,
  },
  {
    id: "2",
    name: "John Willkinson",
    role: "UX Designer Applicant",
    lastMessage: "Here is the Figma link to my revised case study.",
    time: "Yesterday",
    unread: 0,
    online: false,
  },
  {
    id: "3",
    name: "Emily Lee",
    role: "Mobile Developer Candidate",
    lastMessage: "I passed the coding challenge with 100% test coverage.",
    time: "Yesterday",
    unread: 0,
    online: true,
  },
  {
    id: "4",
    name: "Marcus Sterling",
    role: "Lead Tech Recruiter",
    lastMessage: "Let's review the final offers for Q4 hiring today.",
    time: "Nov 22",
    unread: 0,
    online: true,
  },
];

export default function MessagesPage() {
  const [activeChat, setActiveChat] = useState<ChatThread>(chatThreads[0]);
  const [inputMessage, setInputMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "Hubert Gregory",
      text: "Hi Alexandra, thank you for reaching out regarding the Analyst position at SC Group.",
      time: "10:30 AM",
      isMe: false,
    },
    {
      sender: "Alexandra",
      text: "Hello Hubert! Your background in data modeling looks very solid. Are you available for a 30-min technical screening this Thursday?",
      time: "10:35 AM",
      isMe: true,
    },
    {
      sender: "Hubert Gregory",
      text: "Thank you for the interview slot! I'll prepare the financial models.",
      time: "10:42 AM",
      isMe: false,
    },
  ]);

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;
    setMessages([
      ...messages,
      {
        sender: "Alexandra",
        text: inputMessage,
        time: "Just now",
        isMe: true,
      },
    ]);
    setInputMessage("");
  };

  return (
    <div className="min-h-screen bg-[#EDF2F7] flex p-3 md:p-5 select-none font-sans">
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0 px-2 md:px-5">
        <Header
          title="Direct Messages"
          subtitle="Communicate in real time with candidates, recruiters, and hiring managers"
        />

        {/* Chat Application Layout */}
        <div className="flex-1 bg-white rounded-[32px] shadow-sm border border-slate-100 overflow-hidden flex flex-col md:flex-row min-h-[580px]">
          {/* Threads List Sidebar */}
          <div className="w-full md:w-80 border-r border-slate-100 flex flex-col">
            <div className="p-4 border-b border-slate-100">
              <div className="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-2xl border border-slate-100">
                <Search className="w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search conversations..."
                  className="bg-transparent text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none w-full"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2 flex flex-col gap-1">
              {chatThreads.map((thread) => (
                <div
                  key={thread.id}
                  onClick={() => setActiveChat(thread)}
                  className={`p-3 rounded-2xl cursor-pointer transition-all flex items-start gap-3 ${activeChat.id === thread.id
                    ? "bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white"
                    : "hover:bg-slate-50 text-slate-800"
                    }`}
                >
                  <div className="relative">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs ${activeChat.id === thread.id
                        ? "bg-white/20 text-white"
                        : "bg-indigo-100 text-indigo-700"
                        }`}
                    >
                      {thread.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    {thread.online && (
                      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs truncate">
                        {thread.name}
                      </span>
                      <span
                        className={`text-[10px] ${activeChat.id === thread.id
                          ? "text-white/60"
                          : "text-slate-400"
                          }`}
                      >
                        {thread.time}
                      </span>
                    </div>
                    <span
                      className={`text-[10px] font-medium block truncate ${activeChat.id === thread.id
                        ? "text-white/70"
                        : "text-indigo-600"
                        }`}
                    >
                      {thread.role}
                    </span>
                    <p
                      className={`text-[11px] truncate mt-1 ${activeChat.id === thread.id
                        ? "text-white/80"
                        : "text-slate-400"
                        }`}
                    >
                      {thread.lastMessage}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chat Window */}
          <div className="flex-1 flex flex-col justify-between bg-slate-50/50">
            {/* Chat Header */}
            <div className="p-4 bg-white border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-xs">
                  {activeChat.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900 leading-tight">
                    {activeChat.name}
                  </h4>
                  <span className="text-[11px] text-emerald-600 font-semibold">
                    {activeChat.role} • Online
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-slate-400">
                <button className="p-2 rounded-xl hover:bg-slate-100 hover:text-slate-700 transition-colors">
                  <Phone className="w-4 h-4" />
                </button>
                <button className="p-2 rounded-xl hover:bg-slate-100 hover:text-slate-700 transition-colors">
                  <Video className="w-4 h-4" />
                </button>
                <button className="p-2 rounded-xl hover:bg-slate-100 hover:text-slate-700 transition-colors">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${msg.isMe ? "items-end" : "items-start"
                    }`}
                >
                  <div
                    className={`max-w-md p-3.5 rounded-2xl text-xs font-medium ${msg.isMe
                      ? "bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white rounded-br-xs shadow-sm"
                      : "bg-white text-slate-800 rounded-bl-xs border border-slate-100 shadow-sm"
                      }`}
                  >
                    {msg.text}
                  </div>
                  <div className="flex items-center gap-1 mt-1 px-1">
                    <span className="text-[10px] text-slate-400">
                      {msg.time}
                    </span>
                    {msg.isMe && (
                      <CheckCheck className="w-3 h-3 text-indigo-500" />
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Form */}
            <div className="p-4 bg-white border-t border-slate-100 flex items-center gap-2">
              <button className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors">
                <Paperclip className="w-4 h-4" />
              </button>
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Type your message..."
                className="flex-1 bg-slate-50 border border-slate-200/60 rounded-2xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
              />
              <button
                onClick={handleSendMessage}
                className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white p-2.5 rounded-2xl hover:bg-slate-800 transition-all shadow-sm active:scale-95"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
