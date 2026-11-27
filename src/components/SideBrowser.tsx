"use client";

import React, { useState } from "react";
import {
  X,
  ExternalLink,
  Maximize2,
  Minimize2,
  RotateCw,
  Lock,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Send,
  Layers,
} from "lucide-react";
import { useSideBrowser } from "@/context/SideBrowserContext";

export default function SideBrowser() {
  const { isOpen, activeApp, isMaximized, closeBrowser, toggleMaximize } =
    useSideBrowser();
  const [key, setKey] = useState(0);
  const [chatPrompt, setChatPrompt] = useState("");
  const [chatHistory, setChatHistory] = useState([
    {
      role: "assistant",
      text: "Hello Alexandra! ChatGPT Workspace for SC Group is active. What would you like to draft or analyze today?",
    },
  ]);

  if (!isOpen || !activeApp) return null;

  const handleReload = () => {
    setKey((prev) => prev + 1);
  };

  const handleSendPrompt = () => {
    if (!chatPrompt.trim()) return;
    const userMsg = { role: "user", text: chatPrompt };
    setChatHistory((prev) => [...prev, userMsg]);
    setChatPrompt("");

    setTimeout(() => {
      setChatHistory((prev) => [
        ...prev,
        {
          role: "assistant",
          text: `Analyzing "${userMsg.text}" for SC Group: Based on current luxury market comps in New Jersey and Pennsylvania, average closing cycle is currently 16.4 days with $7.8M in completed Q4 volume. Deal drafts have been pre-formatted for your review.`,
        },
      ]);
    }, 600);
  };

  return (
    <div
      className={`fixed top-0 right-0 h-screen z-50 bg-white shadow-[0_0_50px_rgba(0,0,0,0.25)] border-l border-slate-200 flex flex-col transition-all duration-300 ease-in-out ${
        isMaximized
          ? "w-full md:w-[85vw] lg:w-[75vw]"
          : "w-full sm:w-[500px] md:w-[600px] lg:w-[640px]"
      }`}
    >
      {/* Browser Chrome Header */}
      <div className="bg-[#1E293B] text-white p-3 flex flex-col gap-2 select-none shrink-0 shadow-md">
        {/* Top Control Bar */}
        <div className="flex items-center justify-between gap-3">
          {/* App Branding Tab */}
          <div className="flex items-center gap-2 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700/60 max-w-[260px]">
            <div
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: activeApp.accentColor }}
            />
            <span className="text-xs font-bold tracking-wider truncate">
              {activeApp.name}
            </span>
            <span className="text-[10px] text-slate-400 font-medium hidden sm:inline truncate">
              ({activeApp.category})
            </span>
          </div>

          {/* Window Controls */}
          <div className="flex items-center gap-1.5 text-slate-300">
            {/* Open in external tab button */}
            <a
              href={activeApp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-lg hover:bg-slate-700/70 hover:text-white transition-colors"
              title="Open full page in new window"
            >
              <ExternalLink className="w-4 h-4" />
            </a>

            {/* Maximize / Minimize toggle */}
            <button
              onClick={toggleMaximize}
              className="p-1.5 rounded-lg hover:bg-slate-700/70 hover:text-white transition-colors"
              title={isMaximized ? "Restore width" : "Maximize side browser"}
            >
              {isMaximized ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>

            {/* Close button */}
            <button
              onClick={closeBrowser}
              className="p-1.5 rounded-lg hover:bg-rose-500 hover:text-white transition-colors"
              title="Close side browser"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Omnibar / Address bar */}
        <div className="flex items-center gap-2">
          {/* Navigation arrow buttons */}
          <div className="flex items-center gap-1 text-slate-400">
            <button
              disabled
              className="p-1 rounded opacity-40 cursor-not-allowed"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <button
              disabled
              className="p-1 rounded opacity-40 cursor-not-allowed"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleReload}
              className="p-1 rounded hover:bg-slate-700 hover:text-white transition-colors"
              title="Reload frame"
            >
              <RotateCw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* URL Pill Bar */}
          <div className="flex-1 bg-slate-900/90 border border-slate-700/80 rounded-xl px-3 py-1.5 flex items-center gap-2 text-xs text-slate-300">
            <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
            <span className="font-mono text-[11px] truncate">{activeApp.url}</span>
          </div>

          <a
            href={activeApp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-bold px-3 py-1.5 rounded-xl transition-all shadow-sm shrink-0"
          >
            Launch
          </a>
        </div>
      </div>

      {/* Side Browser Content Area */}
      <div className="flex-1 relative flex flex-col bg-slate-50 overflow-hidden">
        {/* Interactive Workspace Panel for ChatGPT */}
        {activeApp.id === "chatgpt" ? (
          <div className="flex-1 flex flex-col bg-slate-900 text-white">
            {/* Header banner */}
            <div className="p-4 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-emerald-600 flex items-center justify-center font-black text-xs text-white shadow-sm">
                  AI
                </div>
                <div>
                  <h4 className="font-bold text-xs">ChatGPT Real Estate Assistant</h4>
                  <span className="text-[10px] text-emerald-400 font-semibold">
                    SC Group Enterprise Model • Live
                  </span>
                </div>
              </div>

              <a
                href="https://chatgpt.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-slate-300 hover:text-white flex items-center gap-1 underline"
              >
                Open Official ChatGPT
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Chat conversation stream */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
              {chatHistory.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${
                    m.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                      m.role === "user"
                        ? "bg-indigo-600 text-white rounded-br-xs"
                        : "bg-slate-800 text-slate-200 rounded-bl-xs border border-slate-700/60"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick prompt suggestions */}
            <div className="px-4 py-2 border-t border-slate-800 flex items-center gap-2 overflow-x-auto text-[11px]">
              <span className="text-slate-400 text-[10px] shrink-0">Quick Prompts:</span>
              {[
                "Draft luxury listing description",
                "Calculate agent commission split",
                "Client negotiation email",
              ].map((q) => (
                <button
                  key={q}
                  onClick={() => {
                    setChatPrompt(q);
                  }}
                  className="px-2.5 py-1 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 whitespace-nowrap text-[10px] border border-slate-700/60"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Prompt input box */}
            <div className="p-3 bg-slate-950/90 border-t border-slate-800 flex items-center gap-2">
              <input
                type="text"
                value={chatPrompt}
                onChange={(e) => setChatPrompt(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendPrompt()}
                placeholder="Message ChatGPT in side browser..."
                className="flex-1 bg-slate-800/80 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
              <button
                onClick={handleSendPrompt}
                className="bg-emerald-600 hover:bg-emerald-500 text-white p-2.5 rounded-xl transition-all shadow-sm active:scale-95"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          /* Live Embed + App Launcher for Canva, Outlook, Dotloop, Lofty, Teams */
          <div className="flex-1 flex flex-col items-center justify-between p-6 bg-gradient-to-b from-white to-slate-100 text-center">
            <div className="w-full flex flex-col items-center max-w-md my-auto">
              {/* App Icon badge */}
              <div
                className="w-20 h-20 rounded-3xl flex items-center justify-center text-white shadow-xl mb-5"
                style={{ backgroundColor: activeApp.accentColor }}
              >
                <span className="text-2xl font-black">
                  {activeApp.name.slice(0, 2)}
                </span>
              </div>

              <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-2">
                {activeApp.name} Application
              </h3>

              <p className="text-xs text-slate-500 leading-relaxed mb-6">
                {activeApp.description}
              </p>

              {/* Security & SSO indicator */}
              <div className="bg-white border border-slate-200/80 p-4 rounded-2xl shadow-xs w-full mb-6 text-left">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800 mb-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>SC Group Single Sign-On (SSO) Active</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Your credentials and session tokens are authenticated. Click below to launch in the side browser workspace.
                </p>
              </div>

              {/* Direct Launch Button */}
              <a
                href={activeApp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-2xl text-white font-bold text-xs tracking-wider uppercase transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
                style={{ backgroundColor: activeApp.accentColor }}
              >
                <span>Launch {activeApp.name} In New Window</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* Embedded Iframe attempt */}
            <div className="w-full mt-4 h-36 rounded-2xl overflow-hidden border border-slate-200 bg-white relative shadow-inner">
              <iframe
                key={key}
                src={activeApp.url}
                title={activeApp.name}
                className="w-full h-full border-none"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              />
              <div className="absolute inset-0 bg-slate-900/10 pointer-events-none flex items-center justify-center">
                <span className="text-[10px] font-bold text-slate-600 bg-white/90 px-3 py-1 rounded-full shadow-xs">
                  Embedded Preview Mode
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
