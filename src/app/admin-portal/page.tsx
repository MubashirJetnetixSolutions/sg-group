"use client";

import React, { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import {
  FileText,
  CheckSquare,
  Users,
  Lock,
  Layers,
  Search,
  Eye,
  Trash2,
  Pencil,
  Plus,
  UserPlus,
  User,
  ChevronDown,
  CheckCircle2,
  Clock,
  X,
} from "lucide-react";

type AdminMainTab = "requests" | "tasks" | "onboarding" | "lockboxes";
type RequestSubTab = "agent_requests" | "my_requests" | "deal_submissions";

export default function AdminPortalPage() {
  const [mainTab, setMainTab] = useState<AdminMainTab>("requests");
  const [requestSubTab, setRequestSubTab] =
    useState<RequestSubTab>("agent_requests");
  const [entriesPerPage, setEntriesPerPage] = useState("10");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAgentId, setSelectedAgentId] = useState<string | null>(null);
  const [lockboxOffice, setLockboxOffice] = useState("All Offices");

  // Modal 1: Add Task
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDesc, setTaskDesc] = useState("");
  const [taskAssignee, setTaskAssignee] = useState("Brittany Schoonover");
  const [taskFileName, setTaskFileName] = useState("");

  // Modal 2: Add Onboarding Agent
  const [isAgentModalOpen, setIsAgentModalOpen] = useState(false);
  const [agentName, setAgentName] = useState("");
  const [agentEmail, setAgentEmail] = useState("");
  const [agentOffice, setAgentOffice] = useState("Augusta Division");
  const [agentStartDate, setAgentStartDate] = useState("");

  // Modal 3: Add Lockbox
  const [isLockboxModalOpen, setIsLockboxModalOpen] = useState(false);
  const [lbAssignedTo, setLbAssignedTo] = useState("");
  const [lbAddress, setLbAddress] = useState("");
  const [lbType, setLbType] = useState("SentriLock");
  const [lbSerial, setLbSerial] = useState("");
  const [lbCode, setLbCode] = useState("");
  const [lbStatus, setLbStatus] = useState("Active");
  const [lbNotes, setLbNotes] = useState("");
  const [lockboxes, setLockboxes] = useState<
    {
      id: string;
      assignedTo: string;
      address: string;
      type: string;
      serial: string;
      code: string;
      status: string;
      notes: string;
    }[]
  >([]);

  // ========================================================
  // TAB 1: REQUESTS DATA (Mockup Images 1, 2, 3)
  // ========================================================
  const agentRequests = [
    {
      id: "#5SR",
      type: "Special Request",
      agent: "Carly Restrepo",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
      date: "Dec 07, 2025 12:41 AM",
      status: "Open",
    },
    {
      id: "#4SR",
      type: "Special Request",
      agent: "Carly Restrepo",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
      date: "Dec 07, 2025 12:40 AM",
      status: "Open",
    },
    {
      id: "#1",
      type: "EMAIL CAMPAIGN FOR MY LISTING",
      agent: "Simon Vassalo",
      avatar:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
      date: "Dec 06, 2025 03:10 AM",
      status: "Closed",
    },
  ];

  const myRequests = [
    {
      id: "#3SR",
      type: "Special Request",
      requestFrom: "Brittany Schoonover",
      fromAvatar:
        "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=200&q=80",
      agent: "Carly Restrepo",
      agentAvatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
      date: "Dec 07, 2025 12:40 AM",
      status: "Open",
    },
    {
      id: "#1SR",
      type: "Special Request",
      requestFrom: "Brittany Schoonover",
      fromAvatar:
        "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=200&q=80",
      agent: "Carly Restrepo",
      agentAvatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
      date: "Dec 07, 2025 12:39 AM",
      status: "Open",
    },
  ];

  const dealSubmissions = [
    {
      id: "#3",
      type: "Deal Submission",
      requestFrom: "—",
      fromAvatar: null,
      agent: "Carly Restrepo",
      agentAvatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
      date: "Jan 09, 2026 12:53 AM",
      status: "Open",
    },
    {
      id: "#2",
      type: "Deal Submission",
      requestFrom: "Brittany Schoonover",
      fromAvatar:
        "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=200&q=80",
      agent: "Carly Restrepo",
      agentAvatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
      date: "Jan 09, 2026 12:31 AM",
      status: "Open",
    },
  ];

  // ========================================================
  // TAB 2: TASKS KANBAN DATA (Mockup Image 4)
  // ========================================================
  const [incompleteTasks, setIncompleteTasks] = useState([
    {
      id: "task-1",
      title: "Task 1",
      description: "some description for task i created",
      assignee: "Brittany Schoonover",
      avatar:
        "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=200&q=80",
      thumbnails: [
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=200&q=80",
      ],
    },
    {
      id: "task-2",
      title: "a new task2",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been...",
      assignee: "Brittany Schoonover",
      avatar:
        "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=200&q=80",
      thumbnails: ["canva", "doc"],
    },
  ]);

  // ========================================================
  // TAB 3: AGENT ONBOARDING DATA (Mockup Image 5)
  // ========================================================
  const [onboardingAgents, setOnboardingAgents] = useState([
    {
      id: "onb-1",
      name: "JONAS GARCIA",
      email: "hubiz@mailinator.com",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
      office: "Augusta Division",
      licenseStatus: "Pending Verification",
      startDate: "Jan 15, 2026",
      steps: [
        { label: "Brokerage W-9 & Tax Forms", completed: true },
        { label: "NJ Real Estate License Transfer", completed: false },
        { label: "Lofty CRM & Outlook Provisioning", completed: true },
        { label: "Dotloop Compliance Orientation", completed: false },
      ],
    },
  ]);

  const selectedOnboardingAgent = onboardingAgents.find(
    (a) => a.id === selectedAgentId
  );

  return (
    <div className="min-h-screen bg-[#EDF2F7] flex p-3 md:p-5 select-none font-sans">
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0 px-2 md:px-5">
        {/* Top Header */}
        <Header
          title="ADMIN PORTAL"
          subtitle="Manage requests, tasks, and team operations"
        />

        {/* Level 1: 4 Primary Tabs */}
        <div className="bg-white rounded-3xl p-2.5 mb-5 shadow-sm border border-slate-100 flex items-center gap-2 overflow-x-auto">
          {[
            { key: "requests", label: "Requests", icon: FileText },
            { key: "tasks", label: "Tasks", icon: CheckSquare },
            { key: "onboarding", label: "Agent Onboarding", icon: Users },
            { key: "lockboxes", label: "Lockboxes", icon: Lock },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = mainTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setMainTab(tab.key as AdminMainTab)}
                className={`flex-1 flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-bold transition-all shrink-0 ${
                  isActive
                    ? "bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                <Icon className="w-4 h-4 stroke-[2]" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* ========================================================
            TAB 1: REQUESTS (Mockup Images 1, 2, 3)
        ======================================================== */}
        {mainTab === "requests" && (
          <div className="space-y-5 animate-fadeIn">
            {/* Level 2: Request Sub-tabs */}
            <div className="bg-white rounded-2xl p-2 shadow-sm border border-slate-100 flex items-center gap-2 overflow-x-auto">
              {[
                { key: "agent_requests", label: "Agent Requests", icon: Users },
                { key: "my_requests", label: "My Requests", icon: FileText },
                {
                  key: "deal_submissions",
                  label: "Deal Submissions",
                  icon: Layers,
                },
              ].map((sub) => {
                const Icon = sub.icon;
                const isActive = requestSubTab === sub.key;
                return (
                  <button
                    key={sub.key}
                    onClick={() => setRequestSubTab(sub.key as RequestSubTab)}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                      isActive
                        ? "bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white shadow-sm"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{sub.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Table Card */}
            <div className="bg-white rounded-[32px] p-6 md:p-7 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100">
              {/* Show entries & Search bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                <div className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                  <span>Show</span>
                  <div className="relative">
                    <select
                      value={entriesPerPage}
                      onChange={(e) => setEntriesPerPage(e.target.value)}
                      className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 pr-7 text-xs font-bold text-slate-800 appearance-none focus:outline-none"
                    >
                      <option value="10">10</option>
                      <option value="25">25</option>
                      <option value="50">50</option>
                    </select>
                    <ChevronDown className="w-3 h-3 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                  <span>entries</span>
                </div>

                <div className="relative w-full sm:w-64">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search requests..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-700 focus:outline-none focus:border-slate-400"
                  />
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto rounded-2xl border border-slate-200/80">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-white border-b border-slate-100 text-slate-400 font-bold text-[10px] uppercase tracking-wider">
                      <th className="py-3.5 px-4">Request #</th>
                      <th className="py-3.5 px-4">Type</th>
                      {(requestSubTab === "my_requests" ||
                        requestSubTab === "deal_submissions") && (
                        <th className="py-3.5 px-4">Request From</th>
                      )}
                      <th className="py-3.5 px-4">Agent</th>
                      <th className="py-3.5 px-4">Date</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {/* Agent Requests Rows */}
                    {requestSubTab === "agent_requests" &&
                      agentRequests
                        .filter(
                          (r) =>
                            r.type
                              .toLowerCase()
                              .includes(searchQuery.toLowerCase()) ||
                            r.agent
                              .toLowerCase()
                              .includes(searchQuery.toLowerCase()) ||
                            r.id
                              .toLowerCase()
                              .includes(searchQuery.toLowerCase())
                        )
                        .map((row) => (
                          <tr
                            key={row.id}
                            className="hover:bg-slate-50/70 transition-colors"
                          >
                            <td className="py-3.5 px-4">
                              <span className="text-[11px] font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg">
                                {row.id}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 font-bold text-slate-800">
                              {row.type}
                            </td>
                            <td className="py-3.5 px-4">
                              <div className="flex items-center gap-2.5">
                                <img
                                  src={row.avatar}
                                  alt={row.agent}
                                  className="w-7 h-7 rounded-full object-cover border border-slate-200"
                                />
                                <span className="font-bold text-slate-800">
                                  {row.agent}
                                </span>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 text-slate-500 font-medium">
                              {row.date}
                            </td>
                            <td className="py-3.5 px-4">
                              <span
                                className={`inline-flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1 rounded-full ${
                                  row.status === "Open"
                                    ? "bg-emerald-50 text-emerald-700"
                                    : "bg-rose-50 text-rose-600"
                                }`}
                              >
                                <span
                                  className={`w-1.5 h-1.5 rounded-full ${
                                    row.status === "Open"
                                      ? "bg-emerald-500"
                                      : "bg-rose-500"
                                  }`}
                                />
                                {row.status}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-center">
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100 flex items-center justify-center transition-colors"
                                  title="View"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  className="w-7 h-7 rounded-lg bg-rose-50 text-rose-500 hover:bg-rose-100 flex items-center justify-center transition-colors"
                                  title="Delete"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}

                    {/* My Requests Rows */}
                    {requestSubTab === "my_requests" &&
                      myRequests
                        .filter(
                          (r) =>
                            r.type
                              .toLowerCase()
                              .includes(searchQuery.toLowerCase()) ||
                            r.agent
                              .toLowerCase()
                              .includes(searchQuery.toLowerCase()) ||
                            r.requestFrom
                              .toLowerCase()
                              .includes(searchQuery.toLowerCase())
                        )
                        .map((row) => (
                          <tr
                            key={row.id}
                            className="hover:bg-slate-50/70 transition-colors"
                          >
                            <td className="py-3.5 px-4">
                              <span className="text-[11px] font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg">
                                {row.id}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 font-bold text-slate-800">
                              {row.type}
                            </td>
                            <td className="py-3.5 px-4">
                              <div className="flex items-center gap-2.5">
                                <img
                                  src={row.fromAvatar}
                                  alt={row.requestFrom}
                                  className="w-7 h-7 rounded-full object-cover border border-slate-200"
                                />
                                <span className="font-bold text-slate-800">
                                  {row.requestFrom}
                                </span>
                              </div>
                            </td>
                            <td className="py-3.5 px-4">
                              <div className="flex items-center gap-2.5">
                                <img
                                  src={row.agentAvatar}
                                  alt={row.agent}
                                  className="w-7 h-7 rounded-full object-cover border border-slate-200"
                                />
                                <span className="font-bold text-slate-800">
                                  {row.agent}
                                </span>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 text-slate-500 font-medium">
                              {row.date}
                            </td>
                            <td className="py-3.5 px-4">
                              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                {row.status}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-center">
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100 flex items-center justify-center transition-colors"
                                  title="View"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  className="w-7 h-7 rounded-lg bg-rose-50 text-rose-500 hover:bg-rose-100 flex items-center justify-center transition-colors"
                                  title="Delete"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}

                    {/* Deal Submissions Rows */}
                    {requestSubTab === "deal_submissions" &&
                      dealSubmissions
                        .filter(
                          (r) =>
                            r.type
                              .toLowerCase()
                              .includes(searchQuery.toLowerCase()) ||
                            r.agent
                              .toLowerCase()
                              .includes(searchQuery.toLowerCase()) ||
                            r.id
                              .toLowerCase()
                              .includes(searchQuery.toLowerCase())
                        )
                        .map((row) => (
                          <tr
                            key={row.id}
                            className="hover:bg-slate-50/70 transition-colors"
                          >
                            <td className="py-3.5 px-4">
                              <span className="text-[11px] font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg">
                                {row.id}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 font-bold text-slate-800">
                              {row.type}
                            </td>
                            <td className="py-3.5 px-4">
                              {row.fromAvatar ? (
                                <div className="flex items-center gap-2.5">
                                  <img
                                    src={row.fromAvatar}
                                    alt={row.requestFrom}
                                    className="w-7 h-7 rounded-full object-cover border border-slate-200"
                                  />
                                  <span className="font-bold text-slate-800">
                                    {row.requestFrom}
                                  </span>
                                </div>
                              ) : (
                                <span className="text-slate-400 font-bold">
                                  —
                                </span>
                              )}
                            </td>
                            <td className="py-3.5 px-4">
                              <div className="flex items-center gap-2.5">
                                <img
                                  src={row.agentAvatar}
                                  alt={row.agent}
                                  className="w-7 h-7 rounded-full object-cover border border-slate-200"
                                />
                                <span className="font-bold text-slate-800">
                                  {row.agent}
                                </span>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 text-slate-500 font-medium">
                              {row.date}
                            </td>
                            <td className="py-3.5 px-4">
                              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                {row.status}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-center">
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100 flex items-center justify-center transition-colors"
                                  title="View"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  className="w-7 h-7 rounded-lg bg-rose-50 text-rose-500 hover:bg-rose-100 flex items-center justify-center transition-colors"
                                  title="Delete"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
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
        )}

        {/* ========================================================
            TAB 2: TASKS KANBAN BOARD (Mockup Image 4)
        ======================================================== */}
        {mainTab === "tasks" && (
          <div className="space-y-5 animate-fadeIn">
            <div className="flex justify-end">
              <button
                onClick={() => setIsTaskModalOpen(true)}
                className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm transition-all active:scale-95"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Task</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
              {/* Column 1: INCOMPLETE */}
              <div className="bg-white rounded-[28px] shadow-sm border border-slate-100 overflow-hidden min-h-[480px]">
                <div className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white text-center py-3 text-xs font-black tracking-widest uppercase">
                  INCOMPLETE
                </div>

                <div className="p-4 space-y-4">
                  {incompleteTasks.map((task) => (
                    <div
                      key={task.id}
                      className="p-4 rounded-2xl border border-slate-200/80 bg-slate-50/40 hover:shadow-md transition-all space-y-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-xs font-black text-slate-900">
                          {task.title}
                        </h4>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            className="w-7 h-7 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-400 hover:text-slate-800"
                            title="Edit"
                          >
                            <Pencil className="w-3 h-3" />
                          </button>
                          <button
                            className="w-7 h-7 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-400 hover:text-rose-600"
                            title="Delete"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      <p className="text-[11px] text-slate-500 leading-relaxed">
                        {task.description}
                      </p>

                      {/* Attachment Thumbnails */}
                      <div className="flex items-center gap-2">
                        {task.thumbnails.map((thumb, idx) =>
                          thumb === "canva" ? (
                            <div
                              key={idx}
                              className="w-10 h-10 rounded-xl bg-gradient-to-r from-[#00C4CC] to-[#7D2AE8] text-white font-black text-[9px] flex items-center justify-center shadow-2xs"
                            >
                              Canva
                            </div>
                          ) : thumb === "doc" ? (
                            <div
                              key={idx}
                              className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-400"
                            >
                              <FileText className="w-4 h-4" />
                            </div>
                          ) : (
                            <img
                              key={idx}
                              src={thumb}
                              alt="Attachment"
                              className="w-10 h-10 rounded-xl object-cover border border-slate-200"
                            />
                          )
                        )}
                      </div>

                      {/* Assignee */}
                      <div className="pt-2 border-t border-slate-200/60 flex items-center gap-2">
                        <img
                          src={task.avatar}
                          alt={task.assignee}
                          className="w-6 h-6 rounded-full object-cover border border-slate-200"
                        />
                        <span className="text-[11px] font-bold text-slate-700">
                          {task.assignee}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Column 2: IN PROGRESS */}
              <div className="bg-white rounded-[28px] shadow-sm border border-slate-100 overflow-hidden min-h-[480px]">
                <div className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white text-center py-3 text-xs font-black tracking-widest uppercase">
                  IN PROGRESS
                </div>
                <div className="p-6 text-center text-xs text-slate-300 font-medium mt-12">
                  No tasks in progress
                </div>
              </div>

              {/* Column 3: DONE */}
              <div className="bg-white rounded-[28px] shadow-sm border border-slate-100 overflow-hidden min-h-[480px]">
                <div className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white text-center py-3 text-xs font-black tracking-widest uppercase">
                  DONE
                </div>
                <div className="p-6 text-center text-xs text-slate-300 font-medium mt-12">
                  No completed tasks
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            TAB 3: AGENT ONBOARDING (Mockup Image 5)
        ======================================================== */}
        {mainTab === "onboarding" && (
          <div className="space-y-5 animate-fadeIn">
            <div className="flex justify-end">
              <button
                onClick={() => setIsAgentModalOpen(true)}
                className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm transition-all active:scale-95"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>Add New Agent</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Left Agents List */}
              <div className="lg:col-span-4 bg-white rounded-[28px] p-4 shadow-sm border border-slate-100 space-y-2.5">
                {onboardingAgents.map((agent) => {
                  const isSelected = selectedAgentId === agent.id;
                  return (
                    <div
                      key={agent.id}
                      onClick={() => setSelectedAgentId(agent.id)}
                      className={`p-3.5 rounded-2xl border flex items-center gap-3.5 cursor-pointer transition-all ${
                        isSelected
                          ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                          : "bg-slate-50/70 hover:bg-slate-100/70 border-slate-200/70 text-slate-900"
                      }`}
                    >
                      <img
                        src={agent.avatar}
                        alt={agent.name}
                        className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0"
                      />
                      <div className="min-w-0">
                        <h4 className="text-xs font-black uppercase tracking-tight truncate">
                          {agent.name}
                        </h4>
                        <span
                          className={`text-[11px] font-medium block truncate ${
                            isSelected ? "text-slate-300" : "text-slate-400"
                          }`}
                        >
                          {agent.email}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right Onboarding Details Panel */}
              <div className="lg:col-span-8 bg-white rounded-[32px] p-8 shadow-sm border border-slate-100 min-h-[280px] flex flex-col justify-center">
                {!selectedOnboardingAgent ? (
                  <div className="flex flex-col items-center justify-center text-center py-8">
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 mb-3">
                      <User className="w-6 h-6" />
                    </div>
                    <p className="text-xs font-semibold text-slate-400">
                      Select an agent to view their onboarding details
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                      <div className="flex items-center gap-3.5">
                        <img
                          src={selectedOnboardingAgent.avatar}
                          alt={selectedOnboardingAgent.name}
                          className="w-12 h-12 rounded-full object-cover border border-slate-200"
                        />
                        <div>
                          <h4 className="text-sm font-black text-slate-900 uppercase">
                            {selectedOnboardingAgent.name}
                          </h4>
                          <span className="text-xs text-slate-400 font-medium">
                            {selectedOnboardingAgent.email} •{" "}
                            {selectedOnboardingAgent.office}
                          </span>
                        </div>
                      </div>
                      <span className="text-[11px] font-bold text-amber-700 bg-amber-50 px-3 py-1 rounded-full">
                        {selectedOnboardingAgent.licenseStatus}
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {selectedOnboardingAgent.steps.map((step, i) => (
                        <div
                          key={i}
                          className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between"
                        >
                          <span className="text-xs font-bold text-slate-800">
                            {step.label}
                          </span>
                          {step.completed ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600">
                              <CheckCircle2 className="w-4 h-4" /> Completed
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-600">
                              <Clock className="w-4 h-4" /> Pending
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            TAB 4: LOCKBOXES (Mockup Image 6)
        ======================================================== */}
        {mainTab === "lockboxes" && (
          <div className="bg-white rounded-[32px] p-6 md:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <h3 className="text-sm font-black text-slate-900 tracking-wider uppercase">
                LOCKBOX RECORDING
              </h3>

              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <select
                    value={lockboxOffice}
                    onChange={(e) => setLockboxOffice(e.target.value)}
                    className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 pr-8 text-xs font-bold text-slate-700 appearance-none focus:outline-none"
                  >
                    <option value="All Offices">All Offices</option>
                    <option value="Augusta">Augusta</option>
                    <option value="Rockaway">Rockaway</option>
                    <option value="Stroudsburg">Stroudsburg</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>

                <button
                  onClick={() => setIsLockboxModalOpen(true)}
                  className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm transition-all active:scale-95"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Lockbox</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200/80">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-white border-b border-slate-100 text-slate-400 font-bold text-[10px] uppercase tracking-wider">
                    <th className="py-3.5 px-4">ASSIGNED TO</th>
                    <th className="py-3.5 px-4">LOCKBOX ADDRESS</th>
                    <th className="py-3.5 px-4">LOCKBOX TYPE</th>
                    <th className="py-3.5 px-4">SERIAL NUMBER</th>
                    <th className="py-3.5 px-4">CODE</th>
                    <th className="py-3.5 px-4">STATUS</th>
                    <th className="py-3.5 px-4">NOTES</th>
                    <th className="py-3.5 px-4 text-right">ACTIONS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {lockboxes.length === 0 ? (
                    <tr>
                      <td
                        colSpan={8}
                        className="py-10 text-center text-xs font-medium text-slate-400"
                      >
                        No lockboxes recorded yet.
                      </td>
                    </tr>
                  ) : (
                    lockboxes.map((lb) => (
                      <tr key={lb.id} className="hover:bg-slate-50/70">
                        <td className="py-3.5 px-4 font-bold text-slate-900">
                          {lb.assignedTo}
                        </td>
                        <td className="py-3.5 px-4 font-medium text-slate-700">
                          {lb.address}
                        </td>
                        <td className="py-3.5 px-4 text-slate-600">{lb.type}</td>
                        <td className="py-3.5 px-4 font-mono text-slate-600">
                          {lb.serial}
                        </td>
                        <td className="py-3.5 px-4 font-mono font-bold text-slate-800">
                          {lb.code}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full">
                            {lb.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-slate-500 truncate max-w-[160px]">
                          {lb.notes || "—"}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            onClick={() =>
                              setLockboxes((prev) =>
                                prev.filter((item) => item.id !== lb.id)
                              )
                            }
                            className="w-7 h-7 rounded-lg bg-rose-50 text-rose-500 hover:bg-rose-100 inline-flex items-center justify-center"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ========================================================
            MODAL 1: ADD NEW TASK
        ======================================================== */}
        {isTaskModalOpen && (
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
            <div className="bg-white rounded-[32px] p-6 md:p-8 max-w-lg w-full shadow-2xl border border-slate-100">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
                <h3 className="text-base font-black text-slate-900 tracking-wide uppercase">
                  ADD NEW TASK
                </h3>
                <button
                  type="button"
                  onClick={() => setIsTaskModalOpen(false)}
                  className="text-slate-400 hover:text-slate-900 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (taskTitle.trim()) {
                    setIncompleteTasks((prev) => [
                      ...prev,
                      {
                        id: Date.now().toString(),
                        title: taskTitle.trim(),
                        description:
                          taskDesc.trim() || "New operational task created.",
                        assignee: taskAssignee,
                        avatar:
                          "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=200&q=80",
                        thumbnails: taskFileName ? ["doc"] : [],
                      },
                    ]);
                  }
                  setTaskTitle("");
                  setTaskDesc("");
                  setTaskFileName("");
                  setIsTaskModalOpen(false);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Task Title
                  </label>
                  <input
                    type="text"
                    value={taskTitle}
                    onChange={(e) => setTaskTitle(e.target.value)}
                    placeholder="Enter task title..."
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Assigned To
                  </label>
                  <select
                    value={taskAssignee}
                    onChange={(e) => setTaskAssignee(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800"
                  >
                    <option value="Brittany Schoonover">
                      Brittany Schoonover
                    </option>
                    <option value="Carly Restrepo">Carly Restrepo</option>
                    <option value="Simon Vassalo">Simon Vassalo</option>
                    <option value="Gretchen Torres">Gretchen Torres</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    value={taskDesc}
                    onChange={(e) => setTaskDesc(e.target.value)}
                    placeholder="Enter task instructions..."
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-3 text-xs font-medium text-slate-800"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Attachment
                  </label>
                  <div className="flex items-center bg-slate-50 border border-slate-200/90 rounded-2xl overflow-hidden">
                    <label className="bg-slate-200/80 hover:bg-slate-200 text-slate-800 text-xs font-bold px-4 py-2.5 cursor-pointer shrink-0">
                      Choose File
                      <input
                        type="file"
                        onChange={(e) =>
                          setTaskFileName(e.target.files?.[0]?.name || "")
                        }
                        className="hidden"
                      />
                    </label>
                    <span className="px-4 text-xs font-medium text-slate-400 truncate">
                      {taskFileName || "No file chosen"}
                    </span>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-end gap-2.5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsTaskModalOpen(false)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-6 py-2.5 rounded-2xl transition-all"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-6 py-2.5 rounded-2xl shadow-sm transition-all active:scale-95"
                  >
                    Save Task
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ========================================================
            MODAL 2: ADD NEW ONBOARDING AGENT
        ======================================================== */}
        {isAgentModalOpen && (
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
            <div className="bg-white rounded-[32px] p-6 md:p-8 max-w-lg w-full shadow-2xl border border-slate-100">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
                <h3 className="text-base font-black text-slate-900 tracking-wide uppercase">
                  ADD NEW ONBOARDING AGENT
                </h3>
                <button
                  type="button"
                  onClick={() => setIsAgentModalOpen(false)}
                  className="text-slate-400 hover:text-slate-900 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (agentName.trim()) {
                    const newId = `onb-${Date.now()}`;
                    setOnboardingAgents((prev) => [
                      ...prev,
                      {
                        id: newId,
                        name: agentName.trim().toUpperCase(),
                        email: agentEmail.trim() || "agent@cbrealty.com",
                        avatar:
                          "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
                        office: agentOffice,
                        licenseStatus: "Pending Verification",
                        startDate: agentStartDate || "TBD",
                        steps: [
                          { label: "Brokerage W-9 & Tax Forms", completed: false },
                          {
                            label: "NJ Real Estate License Transfer",
                            completed: false,
                          },
                          {
                            label: "Lofty CRM & Outlook Provisioning",
                            completed: false,
                          },
                          {
                            label: "Dotloop Compliance Orientation",
                            completed: false,
                          },
                        ],
                      },
                    ]);
                    setSelectedAgentId(newId);
                  }
                  setAgentName("");
                  setAgentEmail("");
                  setAgentStartDate("");
                  setIsAgentModalOpen(false);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Agent Full Name
                  </label>
                  <input
                    type="text"
                    value={agentName}
                    onChange={(e) => setAgentName(e.target.value)}
                    placeholder="e.g., ALEXANDRA VANCE"
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={agentEmail}
                    onChange={(e) => setAgentEmail(e.target.value)}
                    placeholder="agent@cbrealty.com"
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Office Division
                    </label>
                    <select
                      value={agentOffice}
                      onChange={(e) => setAgentOffice(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800"
                    >
                      <option value="Augusta Division">Augusta Division</option>
                      <option value="Rockaway Division">
                        Rockaway Division
                      </option>
                      <option value="Stroudsburg Division">
                        Stroudsburg Division
                      </option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Start Date
                    </label>
                    <input
                      type="date"
                      value={agentStartDate}
                      onChange={(e) => setAgentStartDate(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                    />
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-end gap-2.5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsAgentModalOpen(false)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-6 py-2.5 rounded-2xl transition-all"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-6 py-2.5 rounded-2xl shadow-sm transition-all active:scale-95"
                  >
                    Add Agent
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ========================================================
            MODAL 3: ADD LOCKBOX
        ======================================================== */}
        {isLockboxModalOpen && (
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
            <div className="bg-white rounded-[32px] p-6 md:p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-100">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
                <h3 className="text-base font-black text-slate-900 tracking-wide uppercase">
                  ADD LOCKBOX
                </h3>
                <button
                  type="button"
                  onClick={() => setIsLockboxModalOpen(false)}
                  className="text-slate-400 hover:text-slate-900 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setLockboxes((prev) => [
                    ...prev,
                    {
                      id: Date.now().toString(),
                      assignedTo: lbAssignedTo.trim() || "Carly Restrepo",
                      address: lbAddress.trim() || "TBD",
                      type: lbType,
                      serial: lbSerial.trim() || "SL-90421",
                      code: lbCode.trim() || "4821",
                      status: lbStatus,
                      notes: lbNotes.trim(),
                    },
                  ]);
                  setLbAssignedTo("");
                  setLbAddress("");
                  setLbSerial("");
                  setLbCode("");
                  setLbNotes("");
                  setIsLockboxModalOpen(false);
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Assigned To
                    </label>
                    <input
                      type="text"
                      value={lbAssignedTo}
                      onChange={(e) => setLbAssignedTo(e.target.value)}
                      placeholder="Agent Name"
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Lockbox Type
                    </label>
                    <select
                      value={lbType}
                      onChange={(e) => setLbType(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800"
                    >
                      <option value="SentriLock">SentriLock</option>
                      <option value="Supra iBox">Supra iBox</option>
                      <option value="Combo">Combo</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Lockbox Address
                  </label>
                  <input
                    type="text"
                    value={lbAddress}
                    onChange={(e) => setLbAddress(e.target.value)}
                    placeholder="Property street address..."
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Serial Number
                    </label>
                    <input
                      type="text"
                      value={lbSerial}
                      onChange={(e) => setLbSerial(e.target.value)}
                      placeholder="SL-00124"
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Code
                    </label>
                    <input
                      type="text"
                      value={lbCode}
                      onChange={(e) => setLbCode(e.target.value)}
                      placeholder="1234"
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Status
                    </label>
                    <select
                      value={lbStatus}
                      onChange={(e) => setLbStatus(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800"
                    >
                      <option value="Active">Active</option>
                      <option value="Assigned">Assigned</option>
                      <option value="Returned">Returned</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Notes
                  </label>
                  <textarea
                    rows={2}
                    value={lbNotes}
                    onChange={(e) => setLbNotes(e.target.value)}
                    placeholder="Optional lockbox notes..."
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                  />
                </div>

                <div className="pt-4 flex items-center justify-end gap-2.5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsLockboxModalOpen(false)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-6 py-2.5 rounded-2xl transition-all"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-6 py-2.5 rounded-2xl shadow-sm transition-all active:scale-95"
                  >
                    Save Lockbox
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
