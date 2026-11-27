"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import {
  FileText,
  Building,
  DollarSign,
  Layers,
  Plus,
  Search,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  ChevronDown,
  User,
  Shield,
  CreditCard,
  Briefcase,
  X,
  Send,
  Pencil,
  Trash2,
  Mail,
  MessageSquare,
  CheckSquare,
  Award,
  Trophy,
  TrendingUp,
  BarChart2,
} from "lucide-react";

// Dynamically import ReactApexChart to prevent SSR window reference issues in Next.js
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

type PrimaryTab = "admin_requests" | "transactions" | "listings" | "financials";
type AdminSubTab = "requests" | "office_access";
type TransactionSubTab = "submit_deal" | "commission_bill" | "management";
type FinancialSubTab = "insights" | "awards";

export default function AgentOperationsPage() {
  const [primaryTab, setPrimaryTab] = useState<PrimaryTab>("admin_requests");
  const [adminSubTab, setAdminSubTab] = useState<AdminSubTab>("requests");
  const [transactionSubTab, setTransactionSubTab] =
    useState<TransactionSubTab>("submit_deal");
  const [financialSubTab, setFinancialSubTab] =
    useState<FinancialSubTab>("insights");

  // Interactive modal state for Special Requests and Forms
  const [requestModal, setRequestModal] = useState<{
    recipient: string;
    type: string;
  } | null>(null);

  // Selected Deal Type in Submit My Deal
  const [selectedDealType, setSelectedDealType] = useState<"SALE" | "LEASE" | null>(
    null
  );

  // Financials Leaderboard search
  const [agentSearch, setAgentSearch] = useState("");
  const [officeFilter, setOfficeFilter] = useState("All Offices");

  // Modal 1: Admin Requests -> Add Option
  const [isAddOptionModalOpen, setIsAddOptionModalOpen] = useState(false);
  const [optTitle, setOptTitle] = useState("");
  const [optCategory, setOptCategory] = useState("Custom Form");
  const [optRecipient, setOptRecipient] = useState("Operations Admin");
  const [optFileName, setOptFileName] = useState("");
  const [customFormOptions, setCustomFormOptions] = useState<
    { title: string; image: string }[]
  >([]);

  // Modal 2: Transactions -> Add Transaction
  const [isAddTransactionModalOpen, setIsAddTransactionModalOpen] =
    useState(false);
  const [txAddress, setTxAddress] = useState("");
  const [txPrice, setTxPrice] = useState("");
  const [txType, setTxType] = useState("SALE");
  const [txListDate, setTxListDate] = useState("");
  const [txDocsCount, setTxDocsCount] = useState("0/9");
  const [customTransactions, setCustomTransactions] = useState<
    {
      id: string;
      address: string;
      price: string;
      type: string;
      listDate: string;
      docs: string;
    }[]
  >([]);

  // Modal 3: Listings -> Add Listing
  const [isAddListingModalOpen, setIsAddListingModalOpen] = useState(false);
  const [mlAddress, setMlAddress] = useState("");
  const [mlPrice, setMlPrice] = useState("");
  const [mlBeds, setMlBeds] = useState("");
  const [mlBaths, setMlBaths] = useState("");
  const [mlAcreage, setMlAcreage] = useState("");
  const [mlGarage, setMlGarage] = useState("Yes");
  const [mlAgent, setMlAgent] = useState("Carly Restrepo");
  const [mlPhotoName, setMlPhotoName] = useState("");
  const [customManagedListings, setCustomManagedListings] = useState<
    {
      id: string;
      address: string;
      price: string;
      beds: string;
      baths: string;
      acreage: string;
      garage: string;
      agent: string;
    }[]
  >([]);

  // ========================================================
  // APEX CHARTS CONFIGURATIONS (Image Mockup 2)
  // ========================================================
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

  return (
    <div className="min-h-screen bg-[#EDF2F7] flex p-3 md:p-5 select-none font-sans">
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0 px-2 md:px-5">
        {/* Top Header */}
        <Header
          title="AGENT OPERATIONS"
          subtitle="Administrative requests, transaction submissions, active listings, and financial analytics"
        />

        {/* Level 1: Primary Navigation Pill Bar (Mockup Images 1-5) */}
        <div className="bg-white rounded-3xl p-2.5 mb-4 shadow-sm border border-slate-100 flex items-center gap-2 overflow-x-auto">
          {[
            { key: "admin_requests", label: "ADMIN REQUESTS", icon: FileText },
            { key: "transactions", label: "TRANSACTIONS", icon: Layers },
            { key: "listings", label: "LISTINGS", icon: Building },
            { key: "financials", label: "AGENT FINANCIALS", icon: DollarSign },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = primaryTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setPrimaryTab(tab.key as PrimaryTab)}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-2xl text-xs font-bold transition-all shrink-0 uppercase tracking-wider ${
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

        {/* Level 2: Sub-tabs under ADMIN REQUESTS */}
        {primaryTab === "admin_requests" && (
          <div className="bg-white rounded-2xl p-2 mb-6 shadow-sm border border-slate-100 flex items-center gap-2">
            {[
              { key: "requests", label: "REQUESTS" },
              { key: "office_access", label: "OFFICE ACCESS" },
            ].map((sub) => {
              const isActive = adminSubTab === sub.key;
              return (
                <button
                  key={sub.key}
                  onClick={() => setAdminSubTab(sub.key as AdminSubTab)}
                  className={`flex-1 py-2 rounded-xl text-xs font-black tracking-wider transition-all uppercase text-center ${
                    isActive
                      ? "bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  {sub.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Level 2: Sub-tabs under TRANSACTIONS */}
        {primaryTab === "transactions" && (
          <div className="bg-white rounded-2xl p-2 mb-6 shadow-sm border border-slate-100 flex items-center gap-2 overflow-x-auto">
            {[
              { key: "submit_deal", label: "SUBMIT MY DEAL" },
              { key: "commission_bill", label: "COMMISSION BILL REQUEST" },
              { key: "management", label: "TRANSACTION MANAGEMENT" },
            ].map((sub) => {
              const isActive = transactionSubTab === sub.key;
              return (
                <button
                  key={sub.key}
                  onClick={() => setTransactionSubTab(sub.key as TransactionSubTab)}
                  className={`flex-1 py-2 px-4 rounded-xl text-xs font-black tracking-wider transition-all uppercase text-center shrink-0 ${
                    isActive
                      ? "bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  {sub.label}
                </button>
              );
            })}
          </div>
        )}

        {/* ========================================================
            TAB 1: ADMIN REQUESTS -> REQUESTS (Mockup Image 1)
        ======================================================== */}
        {primaryTab === "admin_requests" && adminSubTab === "requests" && (
          <div className="space-y-6 animate-fadeIn">
            {/* Request Center Container */}
            <div className="bg-white rounded-[32px] p-6 md:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                  <h3 className="text-base font-black text-slate-900 tracking-wide uppercase">
                    REQUEST CENTER
                  </h3>
                  <p className="text-xs text-slate-400 font-medium mt-0.5">
                    Manage special requests and custom forms
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsAddOptionModalOpen(true)}
                    className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm transition-all active:scale-95"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Option</span>
                  </button>
                  <button className="bg-slate-600 hover:bg-slate-700 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm transition-all active:scale-95">
                    <FileText className="w-3.5 h-3.5" />
                    <span>All Requests</span>
                  </button>
                </div>
              </div>

              {/* Section 1: SPECIAL REQUESTS */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <User className="w-4 h-4 text-slate-700" />
                  <h4 className="text-xs font-black text-slate-900 tracking-wider uppercase">
                    SPECIAL REQUESTS
                  </h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Card 1: Brittany Schoonover */}
                  <div
                    onClick={() =>
                      setRequestModal({
                        recipient: "Brittany Schoonover",
                        type: "Special Request",
                      })
                    }
                    className="p-4 rounded-2xl border border-slate-200/90 hover:border-slate-300 hover:shadow-md transition-all flex items-center gap-4 cursor-pointer group bg-slate-50/40"
                  >
                    <img
                      src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=200&q=80"
                      alt="Brittany Schoonover"
                      className="w-12 h-12 rounded-full object-cover border border-slate-200 shadow-xs group-hover:scale-105 transition-transform"
                    />
                    <div>
                      <h5 className="text-xs font-black text-slate-900 tracking-wider uppercase">
                        BRITTANY SCHOONOVER
                      </h5>
                      <span className="text-[11px] text-slate-400 font-medium">
                        Click to send a special request
                      </span>
                    </div>
                  </div>

                  {/* Card 2: Catherine Anderson */}
                  <div
                    onClick={() =>
                      setRequestModal({
                        recipient: "Catherine Anderson",
                        type: "Special Request",
                      })
                    }
                    className="p-4 rounded-2xl border border-slate-200/90 hover:border-slate-300 hover:shadow-md transition-all flex items-center gap-4 cursor-pointer group bg-slate-50/40"
                  >
                    <img
                      src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80"
                      alt="Catherine Anderson"
                      className="w-12 h-12 rounded-full object-cover border border-slate-200 shadow-xs group-hover:scale-105 transition-transform"
                    />
                    <div>
                      <h5 className="text-xs font-black text-slate-900 tracking-wider uppercase">
                        CATHERINE ANDERSON
                      </h5>
                      <span className="text-[11px] text-slate-400 font-medium">
                        Click to send a special request
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 2: CUSTOM FORMS */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <FileText className="w-4 h-4 text-slate-700" />
                  <h4 className="text-xs font-black text-slate-900 tracking-wider uppercase">
                    CUSTOM FORMS
                  </h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  {[
                    {
                      title: "ORDER SIGN",
                      image:
                        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80",
                    },
                    {
                      title: "MARKETING MATERIAL",
                      image:
                        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
                    },
                    {
                      title: "BOOTH HELP",
                      image:
                        "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=600&q=80",
                    },
                    {
                      title: "TRAINING CARD",
                      image:
                        "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80",
                    },
                    {
                      title: "EMAIL CAMPAIGN FOR MY LISTING",
                      image:
                        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80",
                    },
                    ...customFormOptions,
                  ].map((form, idx) => (
                    <div
                      key={idx}
                      onClick={() =>
                        setRequestModal({
                          recipient: "Operations Admin",
                          type: form.title,
                        })
                      }
                      className="relative h-44 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all cursor-pointer group flex flex-col justify-end p-4 border border-slate-200/80"
                    >
                      <img
                        src={form.image}
                        alt={form.title}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                      <span className="relative z-10 text-xs font-black text-white uppercase tracking-wider leading-snug">
                        {form.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            TAB 1: ADMIN REQUESTS -> OFFICE ACCESS (Mockup Image 2)
        ======================================================== */}
        {primaryTab === "admin_requests" && adminSubTab === "office_access" && (
          <div className="bg-white rounded-[32px] p-6 md:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 animate-fadeIn">
            <div className="mb-6">
              <h3 className="text-base font-black text-slate-900 tracking-wide uppercase">
                OFFICE ACCESS DIRECTORY
              </h3>
              <p className="text-xs text-slate-400 font-medium mt-0.5">
                Maintain office access details with standardized core fields and custom fields for each office.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Card 1: AUGUSTA */}
              <div className="bg-slate-950 text-white rounded-[24px] p-5 shadow-md flex flex-col justify-between hover:shadow-xl transition-all">
                <div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 font-bold mb-3 pb-2 border-b border-slate-800">
                    <span>Previous Leads</span>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex items-center gap-1.5 mb-4 text-[10px] font-bold">
                    <span className="bg-[#2563EB] text-white px-2 py-0.5 rounded">New Lead</span>
                    <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded">Needs Follow Up</span>
                    <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded">Inspection</span>
                  </div>
                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-indigo-900 text-indigo-300 font-black text-xs flex items-center justify-center">
                        TL
                      </div>
                      <div>
                        <span className="text-xs font-black block">Test Lead</span>
                        <span className="text-[10px] text-slate-400">Augusta Branch Hub</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-black tracking-widest uppercase mb-3">
                    AUGUSTA
                  </h4>
                  <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 border-t border-slate-800 pt-3">
                    <span className="flex items-center gap-1 hover:text-white cursor-pointer">
                      <MessageSquare className="w-3 h-3" /> SMS
                    </span>
                    <span className="flex items-center gap-1 hover:text-white cursor-pointer">
                      <Mail className="w-3 h-3" /> Email
                    </span>
                    <span className="flex items-center gap-1 hover:text-white cursor-pointer">
                      <CheckSquare className="w-3 h-3" /> Task
                    </span>
                  </div>
                </div>
              </div>

              {/* Card 2: ROCKAWAY */}
              <div className="bg-gradient-to-br from-[#1E293B] to-[#334155] text-white rounded-[24px] p-6 shadow-md flex flex-col justify-end min-h-[220px] hover:shadow-xl transition-all">
                <span className="text-[10px] text-slate-400 uppercase tracking-widest font-black block mb-1">
                  Branch Office
                </span>
                <h4 className="text-base font-black tracking-widest uppercase">
                  ROCKAWAY
                </h4>
              </div>

              {/* Card 3: STROUDSBURG */}
              <div className="bg-gradient-to-br from-[#1E293B] to-[#334155] text-white rounded-[24px] p-6 shadow-md flex flex-col justify-end min-h-[220px] hover:shadow-xl transition-all">
                <span className="text-[10px] text-slate-400 uppercase tracking-widest font-black block mb-1">
                  Branch Office
                </span>
                <h4 className="text-base font-black tracking-widest uppercase">
                  STROUDSBURG
                </h4>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            TAB 2: TRANSACTIONS -> SUBMIT MY DEAL (Mockup Image 3)
        ======================================================== */}
        {primaryTab === "transactions" && transactionSubTab === "submit_deal" && (
          <div className="bg-white rounded-[32px] p-6 md:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 animate-fadeIn">
            <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-4 mb-8">
              <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest block mb-1">
                REMINDER
              </span>
              <p className="text-xs text-slate-600 font-semibold uppercase tracking-tight">
                ALL DEALS MUST BE SUBMITTED 3 WEEKS PRIOR TO CLOSING TO ALLOW FOR A SEAMLESS COMMISSION PROCESS.
              </p>
            </div>

            <h4 className="text-xs font-black text-slate-900 tracking-widest uppercase mb-4">
              SELECT DEAL TYPE
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 max-w-2xl gap-5">
              <div
                onClick={() => setSelectedDealType("SALE")}
                className={`relative h-48 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer group flex items-center justify-center p-4 border ${
                  selectedDealType === "SALE"
                    ? "border-slate-900 ring-4 ring-slate-900/10"
                    : "border-slate-200"
                }`}
              >
                <img
                  src="https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800&q=80"
                  alt="Sale"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/55 group-hover:bg-black/65 transition-colors" />
                <span className="relative z-10 text-2xl font-black text-white tracking-widest uppercase">
                  SALE
                </span>
              </div>

              <div
                onClick={() => setSelectedDealType("LEASE")}
                className={`relative h-48 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer group flex items-center justify-center p-4 border ${
                  selectedDealType === "LEASE"
                    ? "border-slate-900 ring-4 ring-slate-900/10"
                    : "border-slate-200"
                }`}
              >
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
                  alt="Lease"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/55 group-hover:bg-black/65 transition-colors" />
                <span className="relative z-10 text-2xl font-black text-white tracking-widest uppercase">
                  LEASE
                </span>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            TAB 2: TRANSACTIONS -> COMMISSION BILL REQUEST (Mockup Image 4)
        ======================================================== */}
        {primaryTab === "transactions" && transactionSubTab === "commission_bill" && (
          <div className="bg-white rounded-[32px] p-6 md:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 animate-fadeIn">
            <div className="max-w-xs">
              <div
                onClick={() =>
                  setRequestModal({
                    recipient: "Escrow Accounting",
                    type: "Commission Bill - Deal Submission",
                  })
                }
                className="relative h-44 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-end p-4 border border-slate-200"
              >
                <img
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80"
                  alt="Deal Submission"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                <span className="relative z-10 text-xs font-black text-white uppercase tracking-wider">
                  DEAL SUBMISSION
                </span>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            TAB 2: TRANSACTIONS -> TRANSACTION MANAGEMENT (Mockup Image 5)
        ======================================================== */}
        {primaryTab === "transactions" && transactionSubTab === "management" && (
          <div className="bg-white rounded-[32px] p-6 md:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 animate-fadeIn space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-slate-900 tracking-wider uppercase">
                ACTIVE TRANSACTIONS
              </h3>
              <button
                onClick={() => setIsAddTransactionModalOpen(true)}
                className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm transition-all active:scale-95"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>+ ADD TRANSACTION</span>
              </button>
            </div>

            <div className="space-y-4">
              {customTransactions.map((tx) => (
                <div
                  key={tx.id}
                  className="border border-slate-200/90 rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:shadow-md transition-all bg-white"
                >
                  <div className="flex items-center gap-4">
                    <div className="relative w-24 h-16 rounded-xl bg-slate-100 overflow-hidden flex items-center justify-center shrink-0 border border-slate-200">
                      <div className="absolute top-1 left-1 bg-[#16A34A] text-white text-[8px] font-black px-1.5 py-0.5 rounded">
                        ACTIVE
                      </div>
                      <span className="text-[9px] font-black text-slate-400 uppercase">
                        NO PHOTO
                      </span>
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-slate-900 uppercase">
                        {tx.address}
                      </h4>
                      <span className="text-xs text-slate-900 font-black block">
                        LIST PRICE: {tx.price}
                      </span>
                      <span className="text-[10px] font-bold text-rose-600 flex items-center gap-1 mt-0.5">
                        <AlertCircle className="w-3 h-3" /> REQUIRED DOCUMENTS: ({tx.docs})
                      </span>
                    </div>
                  </div>
                  <div className="text-xs">
                    <span className="font-bold text-slate-800 block">
                      TRANSACTION TYPE: {tx.type}
                    </span>
                    <span className="text-slate-500 font-medium">
                      LIST DATE: {tx.listDate}
                    </span>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <button className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-5 py-2 rounded-xl transition-all shadow-sm">
                      ACCESS TRANSACTION
                    </button>
                    <span className="text-[10px] font-medium text-slate-400">
                      SUBMITTED ON: 11/27/2026
                    </span>
                  </div>
                </div>
              ))}
              {/* Row 1 */}
              <div className="border border-slate-200/90 rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:shadow-md transition-all bg-white">
                <div className="flex items-center gap-4">
                  <div className="relative w-24 h-16 rounded-xl bg-slate-900 overflow-hidden flex items-center justify-center shrink-0">
                    <div className="absolute top-1 left-1 bg-[#16A34A] text-white text-[8px] font-black px-1.5 py-0.5 rounded">
                      ACTIVE
                    </div>
                    <span className="text-[9px] font-mono text-slate-400">POLYGON</span>
                  </div>

                  <div>
                    <h4 className="text-xs font-black text-slate-900 uppercase">
                      NO ADDRESS
                    </h4>
                    <span className="text-xs text-slate-500 font-bold block">
                      LIST PRICE: $-
                    </span>
                    <span className="text-[10px] font-bold text-rose-600 flex items-center gap-1 mt-0.5">
                      <AlertCircle className="w-3 h-3" /> REQUIRED DOCUMENTS: (1/1)
                    </span>
                  </div>
                </div>

                <div className="text-xs">
                  <span className="font-bold text-slate-800 block">TRANSACTION TYPE: LEASE</span>
                  <span className="text-slate-400 font-medium">LIST DATE: -</span>
                </div>

                <div className="flex flex-col items-end gap-2 shrink-0">
                  <button className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-5 py-2 rounded-xl transition-all shadow-sm">
                    ACCESS TRANSACTION
                  </button>
                  <span className="text-[10px] font-medium text-slate-400">
                    SUBMITTED ON: 05/05/2026
                  </span>
                  <div className="flex items-center gap-2 mt-1">
                    <button className="px-3 py-1 rounded-full border border-slate-300 text-[10px] font-bold text-slate-700 hover:bg-slate-100 flex items-center gap-1">
                      <Pencil className="w-2.5 h-2.5" />
                      <span>EDIT</span>
                    </button>
                    <button className="px-3 py-1 rounded-full border border-rose-300 text-[10px] font-bold text-rose-600 hover:bg-rose-50 flex items-center gap-1">
                      <Trash2 className="w-2.5 h-2.5" />
                      <span>DELETE</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Row 2: 241 Cook Ave */}
              <div className="border border-slate-200/90 rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:shadow-md transition-all bg-white">
                <div className="flex items-center gap-4">
                  <div className="relative w-24 h-16 rounded-xl bg-slate-100 overflow-hidden flex items-center justify-center shrink-0 border border-slate-200">
                    <div className="absolute top-1 left-1 bg-[#16A34A] text-white text-[8px] font-black px-1.5 py-0.5 rounded">
                      ACTIVE
                    </div>
                    <span className="text-[9px] font-black text-slate-400 uppercase">NO PHOTO</span>
                  </div>

                  <div>
                    <h4 className="text-xs font-black text-slate-900 uppercase">
                      241 COOK AVE, MIDDLESEX, NJ 08846
                    </h4>
                    <span className="text-xs text-slate-900 font-black block">
                      LIST PRICE: $525,000
                    </span>
                    <span className="text-[10px] font-bold text-rose-600 flex items-center gap-1 mt-0.5">
                      <AlertCircle className="w-3 h-3" /> REQUIRED DOCUMENTS: (0/9)
                    </span>
                  </div>
                </div>

                <div className="text-xs">
                  <span className="font-bold text-slate-800 block">TRANSACTION TYPE: SALE</span>
                  <span className="text-slate-500 font-medium">LIST DATE: 01/21/2026</span>
                </div>

                <div className="flex flex-col items-end gap-2 shrink-0">
                  <div className="relative">
                    <button className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-5 py-2 rounded-xl transition-all shadow-sm">
                      ACCESS TRANSACTION
                    </button>
                    <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-rose-600 text-white font-black text-[10px] flex items-center justify-center shadow-sm">
                      9
                    </span>
                  </div>
                  <span className="text-[10px] font-medium text-slate-400">
                    SUBMITTED ON: 05/04/2026
                  </span>
                  <div className="flex items-center gap-2 mt-1">
                    <button className="px-3 py-1 rounded-full border border-slate-300 text-[10px] font-bold text-slate-700 hover:bg-slate-100 flex items-center gap-1">
                      <Pencil className="w-2.5 h-2.5" />
                      <span>EDIT</span>
                    </button>
                    <button className="px-3 py-1 rounded-full border border-rose-300 text-[10px] font-bold text-rose-600 hover:bg-rose-50 flex items-center gap-1">
                      <Trash2 className="w-2.5 h-2.5" />
                      <span>DELETE</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Row 3 */}
              <div className="border border-slate-200/90 rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:shadow-md transition-all bg-white">
                <div className="flex items-center gap-4">
                  <div className="relative w-24 h-16 rounded-xl bg-slate-900 overflow-hidden flex items-center justify-center shrink-0">
                    <div className="absolute top-1 left-1 bg-[#16A34A] text-white text-[8px] font-black px-1.5 py-0.5 rounded">
                      ACTIVE
                    </div>
                    <span className="text-[8px] font-mono text-emerald-400">LOG_TRACE</span>
                  </div>

                  <div>
                    <h4 className="text-xs font-black text-slate-900 uppercase">
                      NO ADDRESS
                    </h4>
                    <span className="text-xs text-slate-500 font-bold block">
                      LIST PRICE: $-
                    </span>
                    <span className="text-[10px] font-bold text-rose-600 flex items-center gap-1 mt-0.5">
                      <AlertCircle className="w-3 h-3" /> REQUIRED DOCUMENTS: (1/9)
                    </span>
                  </div>
                </div>

                <div className="text-xs">
                  <span className="font-bold text-slate-800 block">TRANSACTION TYPE: SALE</span>
                  <span className="text-slate-400 font-medium">LIST DATE: -</span>
                </div>

                <div className="flex flex-col items-end gap-2 shrink-0">
                  <div className="relative">
                    <button className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-5 py-2 rounded-xl transition-all shadow-sm">
                      ACCESS TRANSACTION
                    </button>
                    <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-rose-600 text-white font-black text-[10px] flex items-center justify-center shadow-sm">
                      8
                    </span>
                  </div>
                  <span className="text-[10px] font-medium text-slate-400">
                    SUBMITTED ON: 04/30/2026
                  </span>
                  <div className="flex items-center gap-2 mt-1">
                    <button className="px-3 py-1 rounded-full border border-slate-300 text-[10px] font-bold text-slate-700 hover:bg-slate-100 flex items-center gap-1">
                      <Pencil className="w-2.5 h-2.5" />
                      <span>EDIT</span>
                    </button>
                    <button className="px-3 py-1 rounded-full border border-rose-300 text-[10px] font-bold text-rose-600 hover:bg-rose-50 flex items-center gap-1">
                      <Trash2 className="w-2.5 h-2.5" />
                      <span>DELETE</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            TAB 3: LISTINGS (Mockup Image 1 from recent upload)
        ======================================================== */}
        {primaryTab === "listings" && (
          <div className="space-y-6 animate-fadeIn">
            {/* Top Bar with ADD LISTING button */}
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-black text-slate-900 tracking-wide uppercase">
                  MANAGED LISTINGS
                </h3>
                <p className="text-xs text-slate-400 font-medium">
                  Active agency inventory, Zillow portal integration, and performance tracking
                </p>
              </div>

              <button
                onClick={() => setIsAddListingModalOpen(true)}
                className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-5 py-2.5 rounded-2xl shadow-sm transition-all active:scale-95"
              >
                ADD LISTING
              </button>
            </div>

            {/* 3 Detailed Listings Rows matching Mockup 1 */}
            <div className="space-y-4">
              {customManagedListings.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-[28px] p-6 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 flex flex-col lg:flex-row items-stretch justify-between gap-6 hover:shadow-md transition-all"
                >
                  <div className="flex-1 flex flex-col md:flex-row gap-5">
                    <div className="w-full md:w-44 h-32 rounded-2xl bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center shrink-0">
                      <span className="text-xs font-black text-slate-300 uppercase">
                        NO PHOTO
                      </span>
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="text-sm font-black text-slate-900 tracking-tight uppercase mb-1">
                          {item.address}
                        </h4>
                        <div className="text-xs text-slate-500 font-medium mb-3">
                          List Price:{" "}
                          <span className="font-black text-slate-900">
                            {item.price}
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-4 gap-3 pt-3 border-t border-slate-100 text-left">
                        <div>
                          <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                            Bedrooms
                          </span>
                          <span className="text-xs font-black text-slate-800">
                            {item.beds}
                          </span>
                        </div>
                        <div>
                          <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                            Bathrooms
                          </span>
                          <span className="text-xs font-black text-slate-800">
                            {item.baths}
                          </span>
                        </div>
                        <div>
                          <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                            Acreage
                          </span>
                          <span className="text-xs font-black text-slate-800">
                            {item.acreage}
                          </span>
                        </div>
                        <div>
                          <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                            Garage
                          </span>
                          <span className="text-xs font-black text-slate-800">
                            {item.garage}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="lg:w-96 flex flex-col justify-between pt-4 lg:pt-0 lg:pl-6 border-t lg:border-t-0 lg:border-l border-slate-100">
                    <div className="flex items-center gap-2 justify-end mb-4">
                      <button className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-[11px] font-black px-4 py-2 rounded-xl transition-all shadow-xs">
                        LISTING PORTAL
                      </button>
                      <button className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-[11px] font-black px-4 py-2 rounded-xl transition-all shadow-xs">
                        ORDER ZILLOW SHOWCASE
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                          Zillow Views
                        </span>
                        <span className="text-sm font-black text-slate-900">0</span>
                      </div>
                      <div>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                          Zillow Saves
                        </span>
                        <span className="text-sm font-black text-slate-900">0</span>
                      </div>
                      <div>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                          Website Views
                        </span>
                        <span className="text-sm font-black text-slate-900">0</span>
                      </div>
                      <div>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                          Assigned Agent
                        </span>
                        <span className="text-xs font-black text-slate-800">
                          {item.agent}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              {/* Listing 1: 25 STILLWATER RD. */}
              <div className="bg-white rounded-[28px] p-6 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 flex flex-col lg:flex-row items-stretch justify-between gap-6 hover:shadow-md transition-all">
                {/* Left Photo & Specs */}
                <div className="flex-1 flex flex-col md:flex-row gap-5">
                  <div className="w-full md:w-44 h-32 rounded-2xl bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center shrink-0">
                    <span className="text-xs font-black text-slate-300 uppercase">NO PHOTO</span>
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-sm font-black text-slate-900 tracking-tight uppercase mb-1">
                        25 STILLWATER RD. FREDON, NJA
                      </h4>
                      <div className="text-xs text-slate-500 font-medium mb-3">
                        List Price: <span className="font-black text-slate-900">$23,211</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-4 gap-3 pt-3 border-t border-slate-100 text-left">
                      <div>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                          Bedrooms
                        </span>
                        <span className="text-xs font-black text-slate-800">2</span>
                      </div>
                      <div>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                          Bathrooms
                        </span>
                        <span className="text-xs font-black text-slate-800">3</span>
                      </div>
                      <div>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                          Acreage
                        </span>
                        <span className="text-xs font-black text-slate-800">1200</span>
                      </div>
                      <div>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                          Garage
                        </span>
                        <span className="text-xs font-black text-slate-800">Yes</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Portal Actions & Stats */}
                <div className="lg:w-96 flex flex-col justify-between pt-4 lg:pt-0 lg:pl-6 border-t lg:border-t-0 lg:border-l border-slate-100">
                  <div className="flex items-center gap-2 justify-end mb-4">
                    <button className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-[11px] font-black px-4 py-2 rounded-xl transition-all shadow-xs">
                      LISTING PORTAL
                    </button>
                    <button className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-[11px] font-black px-4 py-2 rounded-xl transition-all shadow-xs">
                      ORDER ZILLOW SHOWCASE
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                        Zillow Views
                      </span>
                      <span className="text-sm font-black text-slate-900">0</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                        Zillow Saves
                      </span>
                      <span className="text-sm font-black text-slate-900">0</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                        Website Views
                      </span>
                      <span className="text-sm font-black text-slate-900">0</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                        Assigned Agent
                      </span>
                      <span className="text-xs font-black text-slate-800">Carly Restrepo</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Listing 2: 2481 BELVIDERE RD. */}
              <div className="bg-white rounded-[28px] p-6 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 flex flex-col lg:flex-row items-stretch justify-between gap-6 hover:shadow-md transition-all">
                <div className="flex-1 flex flex-col md:flex-row gap-5">
                  <div className="w-full md:w-44 h-32 rounded-2xl overflow-hidden shrink-0 shadow-xs">
                    <img
                      src="https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=400&q=80"
                      alt="2481 Belvidere Rd."
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-sm font-black text-slate-900 tracking-tight uppercase mb-1">
                        2481 BELVIDERE RD. PHILLIPSBURG, NJ
                      </h4>
                      <div className="text-xs text-slate-500 font-medium mb-3">
                        List Price: <span className="font-black text-slate-900">$450,000</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-4 gap-3 pt-3 border-t border-slate-100 text-left">
                      <div>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                          Bedrooms
                        </span>
                        <span className="text-xs font-black text-slate-800">2</span>
                      </div>
                      <div>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                          Bathrooms
                        </span>
                        <span className="text-xs font-black text-slate-800">1</span>
                      </div>
                      <div>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                          Acreage
                        </span>
                        <span className="text-xs font-black text-slate-800">1.59</span>
                      </div>
                      <div>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                          Garage
                        </span>
                        <span className="text-xs font-black text-slate-800">Yes</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:w-96 flex flex-col justify-between pt-4 lg:pt-0 lg:pl-6 border-t lg:border-t-0 lg:border-l border-slate-100">
                  <div className="flex items-center gap-2 justify-end mb-4">
                    <button className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-[11px] font-black px-4 py-2 rounded-xl transition-all shadow-xs">
                      LISTING PORTAL
                    </button>
                    <button className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-[11px] font-black px-4 py-2 rounded-xl transition-all shadow-xs">
                      ORDER ZILLOW SHOWCASE
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                        Zillow Views
                      </span>
                      <span className="text-sm font-black text-slate-900">0</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                        Zillow Saves
                      </span>
                      <span className="text-sm font-black text-slate-900">0</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                        Website Views
                      </span>
                      <span className="text-sm font-black text-slate-900">0</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                        Assigned Agent
                      </span>
                      <span className="text-xs font-black text-slate-800">Maria McDonough</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Listing 3: 341 MOUNT HERMON RD. */}
              <div className="bg-white rounded-[28px] p-6 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 flex flex-col lg:flex-row items-stretch justify-between gap-6 hover:shadow-md transition-all">
                <div className="flex-1 flex flex-col md:flex-row gap-5">
                  <div className="w-full md:w-44 h-32 rounded-2xl bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center shrink-0">
                    <span className="text-xs font-black text-slate-300 uppercase">NO PHOTO</span>
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-sm font-black text-slate-900 tracking-tight uppercase mb-1">
                        341 MOUNT HERMON RD. HOPE, NJ
                      </h4>
                      <div className="text-xs text-slate-500 font-medium mb-3">
                        List Price: <span className="font-black text-slate-900">$860,000</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-4 gap-3 pt-3 border-t border-slate-100 text-left">
                      <div>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                          Bedrooms
                        </span>
                        <span className="text-xs font-black text-slate-800">0</span>
                      </div>
                      <div>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                          Bathrooms
                        </span>
                        <span className="text-xs font-black text-slate-800">0</span>
                      </div>
                      <div>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                          Acreage
                        </span>
                        <span className="text-xs font-black text-slate-800">54.96</span>
                      </div>
                      <div>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                          Garage
                        </span>
                        <span className="text-xs font-black text-slate-800">No</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:w-96 flex flex-col justify-between pt-4 lg:pt-0 lg:pl-6 border-t lg:border-t-0 lg:border-l border-slate-100">
                  <div className="flex items-center gap-2 justify-end mb-4">
                    <button className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-[11px] font-black px-4 py-2 rounded-xl transition-all shadow-xs">
                      LISTING PORTAL
                    </button>
                    <button className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-[11px] font-black px-4 py-2 rounded-xl transition-all shadow-xs">
                      ORDER ZILLOW SHOWCASE
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                        Zillow Views
                      </span>
                      <span className="text-sm font-black text-slate-900">0</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                        Zillow Saves
                      </span>
                      <span className="text-sm font-black text-slate-900">0</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                        Website Views
                      </span>
                      <span className="text-sm font-black text-slate-900">0</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                        Assigned Agent
                      </span>
                      <span className="text-xs font-black text-slate-800">Maria McDonough</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            TAB 4: AGENT FINANCIALS (Mockup Image 2 - Elevated Insight)
        ======================================================== */}
        {primaryTab === "financials" && (
          <div className="space-y-6 animate-fadeIn">
            {/* Header with 2026 Year pill */}
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-black text-slate-900 tracking-wide uppercase">
                  ELEVATED INSIGHT
                </h3>
                <p className="text-xs text-slate-400 font-medium">
                  Track goals, monitor progress, and celebrate achievements
                </p>
              </div>

              <span className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white font-black text-xs px-4 py-1.5 rounded-full shadow-xs">
                2026
              </span>
            </div>

            {/* BRAND GOALS Card */}
            <div className="bg-white rounded-[32px] p-6 md:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100">
              <div className="flex items-center justify-between mb-6 pb-2 border-b border-slate-100">
                <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                  BRAND GOALS
                </h4>
                <div className="flex items-center gap-2">
                  <button className="px-4 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50">
                    Edit
                  </button>
                  <button className="px-4 py-1.5 rounded-xl bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold shadow-xs">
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
                        <span className="text-slate-400 font-bold uppercase text-[10px]">CLOSED</span>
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
                        <span className="text-slate-400 font-bold uppercase text-[10px]">PENDING</span>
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
                        <span className="text-slate-400 font-bold uppercase text-[10px]">CLOSED</span>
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
                        <span className="text-slate-400 font-bold uppercase text-[10px]">PENDING</span>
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
            <div className="bg-white rounded-2xl p-2 shadow-sm border border-slate-100 flex items-center gap-2">
              <button
                onClick={() => setFinancialSubTab("insights")}
                className={`flex-1 py-2 rounded-xl text-xs font-black tracking-wider transition-all uppercase text-center ${
                  financialSubTab === "insights"
                    ? "bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                INSIGHTS
              </button>
              <button
                onClick={() => setFinancialSubTab("awards")}
                className={`flex-1 py-2 rounded-xl text-xs font-black tracking-wider transition-all uppercase text-center ${
                  financialSubTab === "awards"
                    ? "bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                AWARDS
              </button>
            </div>

            {/* Section 2: Two ApexCharts side by side */}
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

            {/* Section 3: Leaderboards */}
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
                      <span className="text-xs font-black text-slate-400"># 1</span>
                      <img
                        src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80"
                        alt="Gretchen Torres"
                        className="w-8 h-8 rounded-full object-cover border border-slate-200"
                      />
                      <span className="text-xs font-black text-slate-800">Gretchen Torres</span>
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
                      {/* Row 1: Carly Restrepo */}
                      <tr className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-4 pl-2 font-black text-slate-400">1</td>
                        <td className="py-4">
                          <div className="flex items-center gap-2.5">
                            <img
                              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80"
                              alt="Carly Restrepo"
                              className="w-8 h-8 rounded-full object-cover border border-slate-200"
                            />
                            <span className="font-black text-slate-900">Carly Restrepo</span>
                          </div>
                        </td>
                        <td className="py-4 font-mono font-bold text-slate-900">
                          $10,398,000
                        </td>
                        <td className="py-4 font-mono font-bold text-slate-700">35</td>
                        <td className="py-4 pr-2">
                          <div className="space-y-1.5 min-w-[200px]">
                            <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                              <span>$10,398,000 / $20,000,000</span>
                              <span>52%</span>
                            </div>
                            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-slate-800 rounded-full"
                                style={{ width: "52%" }}
                              />
                            </div>
                            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                              <span>35 / 200 units</span>
                              <span>17.5%</span>
                            </div>
                            <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-slate-400 rounded-full"
                                style={{ width: "17.5%" }}
                              />
                            </div>
                          </div>
                        </td>
                      </tr>

                      {/* Row 2: Gretchen Torres */}
                      <tr className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-4 pl-2 font-black text-slate-400">2</td>
                        <td className="py-4">
                          <div className="flex items-center gap-2.5">
                            <img
                              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80"
                              alt="Gretchen Torres"
                              className="w-8 h-8 rounded-full object-cover border border-slate-200"
                            />
                            <span className="font-black text-slate-900">Gretchen Torres</span>
                          </div>
                        </td>
                        <td className="py-4 font-mono font-bold text-slate-900">
                          $2,000
                        </td>
                        <td className="py-4 font-mono font-bold text-slate-700">1</td>
                        <td className="py-4 pr-2">
                          <div className="space-y-1.5 min-w-[200px]">
                            <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                              <span>$2,000 / $100,000</span>
                              <span>2%</span>
                            </div>
                            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-slate-800 rounded-full"
                                style={{ width: "2%" }}
                              />
                            </div>
                            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                              <span>1 / 20 units</span>
                              <span>5%</span>
                            </div>
                            <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-slate-400 rounded-full"
                                style={{ width: "5%" }}
                              />
                            </div>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Request Modal */}
        {requestModal && (
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
            <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-100">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                <div>
                  <h4 className="text-sm font-black text-slate-900 uppercase">
                    {requestModal.type}
                  </h4>
                  <span className="text-xs font-medium text-slate-400">
                    Recipient: {requestModal.recipient}
                  </span>
                </div>
                <button
                  onClick={() => setRequestModal(null)}
                  className="text-slate-400 hover:text-slate-900 p-1 rounded-xl"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 mb-5">
                <div>
                  <label className="text-[10px] font-black text-slate-700 uppercase tracking-wider block mb-1">
                    Details / Instructions
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Enter instructions or requirements..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 focus:outline-none focus:border-slate-400"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setRequestModal(null)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold px-4 py-2 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    alert("Request submitted successfully!");
                    setRequestModal(null);
                  }}
                  className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Request</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            MODAL 1: ADD REQUEST OPTION (Tab 1: Admin Requests)
        ======================================================== */}
        {isAddOptionModalOpen && (
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
            <div className="bg-white rounded-[32px] p-6 md:p-8 max-w-lg w-full shadow-2xl border border-slate-100">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
                <h3 className="text-base font-black text-slate-900 tracking-wide uppercase">
                  ADD REQUEST OPTION
                </h3>
                <button
                  type="button"
                  onClick={() => setIsAddOptionModalOpen(false)}
                  className="text-slate-400 hover:text-slate-900 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (optTitle.trim()) {
                    setCustomFormOptions((prev) => [
                      ...prev,
                      {
                        title: optTitle.trim().toUpperCase(),
                        image:
                          "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80",
                      },
                    ]);
                  }
                  setOptTitle("");
                  setOptFileName("");
                  setIsAddOptionModalOpen(false);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Option Title
                  </label>
                  <input
                    type="text"
                    value={optTitle}
                    onChange={(e) => setOptTitle(e.target.value)}
                    placeholder="e.g., OPEN HOUSE SIGNAGE"
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Option Type
                    </label>
                    <select
                      value={optCategory}
                      onChange={(e) => setOptCategory(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800"
                    >
                      <option value="Custom Form">Custom Form</option>
                      <option value="Special Request">Special Request</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Assigned Admin
                    </label>
                    <input
                      type="text"
                      value={optRecipient}
                      onChange={(e) => setOptRecipient(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Cover Thumbnail
                  </label>
                  <div className="flex items-center bg-slate-50 border border-slate-200/90 rounded-2xl overflow-hidden">
                    <label className="bg-slate-200/80 hover:bg-slate-200 text-slate-800 text-xs font-bold px-4 py-2.5 cursor-pointer shrink-0">
                      Choose File
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          setOptFileName(e.target.files?.[0]?.name || "")
                        }
                        className="hidden"
                      />
                    </label>
                    <span className="px-4 text-xs font-medium text-slate-400 truncate">
                      {optFileName || "No file chosen"}
                    </span>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-end gap-2.5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsAddOptionModalOpen(false)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-6 py-2.5 rounded-2xl transition-all"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-6 py-2.5 rounded-2xl shadow-sm transition-all active:scale-95"
                  >
                    Save Option
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ========================================================
            MODAL 2: ADD TRANSACTION (Tab 2: Transactions)
        ======================================================== */}
        {isAddTransactionModalOpen && (
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
            <div className="bg-white rounded-[32px] p-6 md:p-8 max-w-lg w-full shadow-2xl border border-slate-100">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
                <h3 className="text-base font-black text-slate-900 tracking-wide uppercase">
                  ADD TRANSACTION
                </h3>
                <button
                  type="button"
                  onClick={() => setIsAddTransactionModalOpen(false)}
                  className="text-slate-400 hover:text-slate-900 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setCustomTransactions((prev) => [
                    {
                      id: Date.now().toString(),
                      address: txAddress.trim().toUpperCase() || "NO ADDRESS",
                      price: txPrice.trim() || "$-",
                      type: txType,
                      listDate: txListDate || "-",
                      docs: txDocsCount || "0/9",
                    },
                    ...prev,
                  ]);
                  setTxAddress("");
                  setTxPrice("");
                  setTxListDate("");
                  setIsAddTransactionModalOpen(false);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Property Address
                  </label>
                  <input
                    type="text"
                    value={txAddress}
                    onChange={(e) => setTxAddress(e.target.value)}
                    placeholder="e.g., 241 COOK AVE, MIDDLESEX, NJ 08846"
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      List Price
                    </label>
                    <input
                      type="text"
                      value={txPrice}
                      onChange={(e) => setTxPrice(e.target.value)}
                      placeholder="$525,000"
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Transaction Type
                    </label>
                    <select
                      value={txType}
                      onChange={(e) => setTxType(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800"
                    >
                      <option value="SALE">SALE</option>
                      <option value="LEASE">LEASE</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      List Date
                    </label>
                    <input
                      type="date"
                      value={txListDate}
                      onChange={(e) => setTxListDate(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Required Documents
                    </label>
                    <input
                      type="text"
                      value={txDocsCount}
                      onChange={(e) => setTxDocsCount(e.target.value)}
                      placeholder="0/9"
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                    />
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-end gap-2.5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsAddTransactionModalOpen(false)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-6 py-2.5 rounded-2xl transition-all"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-6 py-2.5 rounded-2xl shadow-sm transition-all active:scale-95"
                  >
                    Create Transaction
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ========================================================
            MODAL 3: ADD MANAGED LISTING (Tab 3: Listings)
        ======================================================== */}
        {isAddListingModalOpen && (
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
            <div className="bg-white rounded-[32px] p-6 md:p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-100">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
                <h3 className="text-base font-black text-slate-900 tracking-wide uppercase">
                  ADD MANAGED LISTING
                </h3>
                <button
                  type="button"
                  onClick={() => setIsAddListingModalOpen(false)}
                  className="text-slate-400 hover:text-slate-900 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setCustomManagedListings((prev) => [
                    {
                      id: Date.now().toString(),
                      address: mlAddress.trim().toUpperCase(),
                      price: mlPrice.trim() || "$450,000",
                      beds: mlBeds || "3",
                      baths: mlBaths || "2",
                      acreage: mlAcreage || "1.25",
                      garage: mlGarage,
                      agent: mlAgent,
                    },
                    ...prev,
                  ]);
                  setMlAddress("");
                  setMlPrice("");
                  setMlBeds("");
                  setMlBaths("");
                  setMlAcreage("");
                  setMlPhotoName("");
                  setIsAddListingModalOpen(false);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Property Address
                  </label>
                  <input
                    type="text"
                    value={mlAddress}
                    onChange={(e) => setMlAddress(e.target.value)}
                    placeholder="e.g., 2481 BELVIDERE RD. PHILLIPSBURG, NJ"
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      List Price
                    </label>
                    <input
                      type="text"
                      value={mlPrice}
                      onChange={(e) => setMlPrice(e.target.value)}
                      placeholder="$450,000"
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Assigned Agent
                    </label>
                    <input
                      type="text"
                      value={mlAgent}
                      onChange={(e) => setMlAgent(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Bedrooms
                    </label>
                    <input
                      type="text"
                      value={mlBeds}
                      onChange={(e) => setMlBeds(e.target.value)}
                      placeholder="2"
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-3.5 py-2 text-xs font-medium text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Bathrooms
                    </label>
                    <input
                      type="text"
                      value={mlBaths}
                      onChange={(e) => setMlBaths(e.target.value)}
                      placeholder="1"
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-3.5 py-2 text-xs font-medium text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Acreage
                    </label>
                    <input
                      type="text"
                      value={mlAcreage}
                      onChange={(e) => setMlAcreage(e.target.value)}
                      placeholder="1.59"
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-3.5 py-2 text-xs font-medium text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Garage
                    </label>
                    <select
                      value={mlGarage}
                      onChange={(e) => setMlGarage(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-3.5 py-2 text-xs font-bold text-slate-800"
                    >
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Property Photo
                  </label>
                  <div className="flex items-center bg-slate-50 border border-slate-200/90 rounded-2xl overflow-hidden">
                    <label className="bg-slate-200/80 hover:bg-slate-200 text-slate-800 text-xs font-bold px-4 py-2.5 cursor-pointer shrink-0">
                      Choose File
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          setMlPhotoName(e.target.files?.[0]?.name || "")
                        }
                        className="hidden"
                      />
                    </label>
                    <span className="px-4 text-xs font-medium text-slate-400 truncate">
                      {mlPhotoName || "No file chosen"}
                    </span>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-end gap-2.5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsAddListingModalOpen(false)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-6 py-2.5 rounded-2xl transition-all"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-6 py-2.5 rounded-2xl shadow-sm transition-all active:scale-95"
                  >
                    Add Listing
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
