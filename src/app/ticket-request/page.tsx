"use client";

import React, { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { Ticket, Plus, CheckCircle, Clock, AlertCircle, Filter } from "lucide-react";

interface ServiceTicket {
  id: string;
  subject: string;
  requestedBy: string;
  category: "Access" | "Equipment" | "Offer Approval" | "Background Check";
  priority: "High" | "Medium" | "Low";
  status: "Open" | "In Review" | "Resolved";
  date: string;
}

const initialTickets: ServiceTicket[] = [
  {
    id: "TCK-8092",
    subject: "Fast-track background verification for Hubert Gregory",
    requestedBy: "Alexandra Vance",
    category: "Background Check",
    priority: "High",
    status: "In Review",
    date: "Nov 24, 2026",
  },
  {
    id: "TCK-8091",
    subject: "Executive sign-off on Lead Fullstack Architect compensation package",
    requestedBy: "Marcus Sterling",
    category: "Offer Approval",
    priority: "High",
    status: "Open",
    date: "Nov 23, 2026",
  },
  {
    id: "TCK-8089",
    subject: "MacBook Pro M4 provisioning for incoming UX Designer",
    requestedBy: "Elena Rostova",
    category: "Equipment",
    priority: "Medium",
    status: "Resolved",
    date: "Nov 21, 2026",
  },
  {
    id: "TCK-8088",
    subject: "LinkedIn Recruiter Enterprise license renewal",
    requestedBy: "Alexandra Vance",
    category: "Access",
    priority: "Low",
    status: "Resolved",
    date: "Nov 20, 2026",
  },
];

export default function TicketRequestPage() {
  const [tickets, setTickets] = useState<ServiceTicket[]>(initialTickets);
  const [filterStatus, setFilterStatus] = useState("All");

  const filtered = tickets.filter(
    (t) => filterStatus === "All" || t.status === filterStatus
  );

  return (
    <div className="min-h-screen bg-[#EDF2F7] flex p-3 md:p-5 select-none font-sans">
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0 px-2 md:px-5">
        <Header
          title="Tickets & Service Requests"
          subtitle="Track internal HR approvals, IT access requests, and verification tickets"
        />

        {/* Status Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
          <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-slate-400">Open Tickets</span>
              <h3 className="text-2xl font-bold text-slate-900 mt-1">2</h3>
            </div>
            <div className="w-11 h-11 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-slate-400">In Review</span>
              <h3 className="text-2xl font-bold text-slate-900 mt-1">1</h3>
            </div>
            <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <AlertCircle className="w-5 h-5" />
            </div>
          </div>
          <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-slate-400">Resolved This Month</span>
              <h3 className="text-2xl font-bold text-slate-900 mt-1">19</h3>
            </div>
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Table Container */}
        <div className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2">
              {["All", "Open", "In Review", "Resolved"].map((s) => (
                <button
                  key={s}
                  onClick={() => setFilterStatus(s)}
                  className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all ${
                    filterStatus === s
                      ? "bg-slate-900 text-white"
                      : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <button className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-2xl text-xs font-bold hover:bg-slate-800 transition-all shadow-sm">
              <Plus className="w-4 h-4" />
              New Ticket
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 font-semibold">
                  <th className="pb-3 pl-3">Ticket ID</th>
                  <th className="pb-3">Subject</th>
                  <th className="pb-3">Category</th>
                  <th className="pb-3">Priority</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3 pr-3 text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((ticket) => (
                  <tr key={ticket.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-4 pl-3 font-bold text-slate-800">
                      {ticket.id}
                    </td>
                    <td className="py-4 font-semibold text-slate-900 max-w-xs">
                      {ticket.subject}
                    </td>
                    <td className="py-4">
                      <span className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full font-medium">
                        {ticket.category}
                      </span>
                    </td>
                    <td className="py-4">
                      <span
                        className={`font-bold ${
                          ticket.priority === "High"
                            ? "text-rose-600"
                            : ticket.priority === "Medium"
                            ? "text-amber-600"
                            : "text-slate-500"
                        }`}
                      >
                        {ticket.priority}
                      </span>
                    </td>
                    <td className="py-4">
                      <span
                        className={`px-2.5 py-1 rounded-full font-bold ${
                          ticket.status === "Open"
                            ? "bg-amber-100 text-amber-700"
                            : ticket.status === "In Review"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-emerald-100 text-emerald-700"
                        }`}
                      >
                        {ticket.status}
                      </span>
                    </td>
                    <td className="py-4 pr-3 text-right text-slate-400 font-medium">
                      {ticket.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
