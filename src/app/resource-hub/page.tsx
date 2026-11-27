"use client";

import React, { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import {
  Users,
  Briefcase,
  FileWarning,
  FolderOpen,
  HeartHandshake,
  FileCheck2,
  Download,
  Phone,
  Mail,
  Plus,
  Check,
  Info,
  Clock,
  MapPin,
  X,
} from "lucide-react";

type ResourceTab =
  | "roster"
  | "affiliates"
  | "disclaimers"
  | "forms"
  | "outreach"
  | "dotloop";

export default function ResourceHubPage() {
  const [activeTab, setActiveTab] = useState<ResourceTab>("roster");
  const [rosterRegion, setRosterRegion] = useState<
    "New Jersey" | "Pennsylvania" | "Staff"
  >("New Jersey");
  const [affiliateCategory, setAffiliateCategory] = useState("Mortgages");
  const [formsState, setFormsState] = useState<"New Jersey" | "Pennsylvania">(
    "New Jersey"
  );
  const [dotloopMode, setDotloopMode] = useState<"BETA" | "NON-BETA">("BETA");

  // Modal 1: Add Document (Forms & Documents tab)
  const [isDocModalOpen, setIsDocModalOpen] = useState(false);
  const [docTitle, setDocTitle] = useState("");
  const [docRegion, setDocRegion] = useState<"New Jersey" | "Pennsylvania">(
    "New Jersey"
  );
  const [docAuthor, setDocAuthor] = useState("Simon Vassalo");
  const [docFileName, setDocFileName] = useState("");
  const [customDocuments, setCustomDocuments] = useState<
    { id: string; title: string; author: string; region: string }[]
  >([]);

  // Modal 2: Add Event (Outreach Committee tab)
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [evTitle, setEvTitle] = useState("");
  const [evDay, setEvDay] = useState("15");
  const [evMonth, setEvMonth] = useState("OCT");
  const [evTime, setEvTime] = useState("12:00 - 13:00");
  const [evLocation, setEvLocation] = useState(
    "47 Route 206, Suite 3, Augusta, NJ 07822"
  );
  const [evDaysLeft, setEvDaysLeft] = useState("5 DAYS");
  const [outreachEvents, setOutreachEvents] = useState([
    {
      id: "ev-1",
      day: "08",
      month: "SEP",
      title: "HAPPY HOMES PROJECT MEETING",
      location: "Location: 47 Route 206, Suite 3, Augusta, NJ 07822 Time: 12 PM - 1 PM",
      time: "12:00 - 13:00",
      badge: "2 DAYS",
    },
  ]);

  // ========================================================
  // TAB 1: ROSTER DATA (Mockup Image 1)
  // ========================================================
  const rosterData = {
    "New Jersey": [
      {
        name: "Simon Vassalo",
        phone: "(973) 536-8554",
        email: "simon.vassalo@cbmoves.com",
        license: "1863335",
        avatar:
          "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
      },
      {
        name: "Carly Restrepo",
        phone: "(862) 591-0717",
        email: "carly.restrepo@cbrealty.com",
        license: "2039439",
        avatar:
          "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
      },
      {
        name: "Gretchen Torres",
        phone: "(973) 903-0909",
        email: "gretchen.torres@cbrealty.com",
        license: "0231175",
        avatar:
          "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      },
      {
        name: "Peter Sudol",
        phone: "(973) 862-3539",
        email: "peter.sudol@cbrealty.com",
        license: "1757603",
        avatar:
          "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80",
      },
      {
        name: "Victoria Dipaolo-Castelonia",
        phone: "(201) 841-0114",
        email: "victoria.dipaolocast@cbrealty.com",
        license: "1866109",
        avatar:
          "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
      },
      {
        name: "Christine Lindo",
        phone: "(973) 902-2425",
        email: "christine.lindo@cbrealty.com",
        license: "1433346",
        avatar:
          "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=200&q=80",
      },
      {
        name: "Thomas Nicholas",
        phone: "(201) 539-3183",
        email: "thomas.nicholas@cbrealty.com",
        license: "2293837",
        avatar:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      },
      {
        name: "Karrie-Ann Versace",
        phone: "(973) 460-1354",
        email: "karrieann.versace@cbrealty.com",
        license: "2076288",
        avatar:
          "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=200&q=80",
      },
      {
        name: "Christopher DeRosa",
        phone: "(973) 975-2331",
        email: "chris.derosa@cbrealty.com",
        license: "2079199",
        avatar:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      },
    ],
    Pennsylvania: [
      {
        name: "Carol Serrano",
        phone: "(570) 421-8890",
        email: "carol.serrano@cbrealty.com",
        license: "RS348921",
        avatar:
          "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=200&q=80",
      },
      {
        name: "Marisol Sharpless",
        phone: "(570) 801-4421",
        email: "marisol.sharpless@cbrealty.com",
        license: "RS352104",
        avatar:
          "https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?auto=format&fit=crop&w=200&q=80",
      },
      {
        name: "Nick Leeson",
        phone: "(570) 620-3318",
        email: "nick.leeson@cbrealty.com",
        license: "RS361009",
        avatar:
          "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80",
      },
    ],
    Staff: [
      {
        name: "Brittany Schoonover",
        phone: "(973) 383-7400",
        email: "brittany.schoonover@cbrealty.com",
        license: "Operations Lead",
        avatar:
          "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=200&q=80",
      },
      {
        name: "Catherine Anderson",
        phone: "(973) 383-7401",
        email: "catherine.anderson@cbrealty.com",
        license: "Admin Coordinator",
        avatar:
          "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      },
    ],
  };

  // ========================================================
  // TAB 5: OUTREACH COMMITTEE MEMBERS (Mockup Image 5)
  // ========================================================
  const committeeMembers = [
    {
      name: "VICTORIA DIPAOLO-CASTELONIA",
      email: "victoria.dipaolocast@cbrealty.com",
      avatar:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "KARRIE-ANN VERSACE",
      email: "karrieann.versace@cbrealty.com",
      avatar:
        "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "CAITLIN S. PARENTEAU",
      email: "caitlin.parenteau@cbrealty.com",
      avatar:
        "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "CYNTHIA CHASE",
      email: "cynthia.chase@cbrealty.com",
      avatar:
        "https://images.unsplash.com/photo-1573497019236-17f8177b81e8?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "TERESA FENIELLO",
      email: "teresa.feniello@cbrealty.com",
      avatar:
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "BRIE PARKER",
      email: "brie.parker@cbrealty.com",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    },
  ];

  const handleExportCSV = () => {
    const rows = rosterData[rosterRegion];
    const header = "Agent Name,Phone Number,Email Address,License Number\n";
    const body = rows
      .map((r) => `"${r.name}","${r.phone}","${r.email}","${r.license}"`)
      .join("\n");
    const blob = new Blob([header + body], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `roster-${rosterRegion.toLowerCase().replace(" ", "-")}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#EDF2F7] flex p-3 md:p-5 select-none font-sans">
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0 px-2 md:px-5">
        {/* Top Header */}
        <Header
          title="RESOURCE HUB"
          subtitle="Team roster, vendors, and important documents"
        />

        {/* 6 Tab Navigation Pill Bar (Mockup Images 1-6) */}
        <div className="bg-white rounded-3xl p-2.5 mb-6 shadow-sm border border-slate-100 flex items-center gap-1.5 overflow-x-auto">
          {[
            { key: "roster", label: "ROSTER", icon: Users },
            { key: "affiliates", label: "AFFILIATES/VENDORS", icon: Briefcase },
            { key: "disclaimers", label: "DISCLAIMERS", icon: FileWarning },
            { key: "forms", label: "FORMS & DOCUMENTS", icon: FolderOpen },
            {
              key: "outreach",
              label: "OUTREACH COMMITTEE",
              icon: HeartHandshake,
            },
            { key: "dotloop", label: "DOTLOOP", icon: FileCheck2 },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as ResourceTab)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-bold transition-all shrink-0 uppercase tracking-wider ${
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
            TAB 1: ROSTER (Mockup Image 1)
        ======================================================== */}
        {activeTab === "roster" && (
          <div className="bg-white rounded-[32px] p-6 md:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
              <div className="space-y-3">
                <h3 className="text-sm font-black text-slate-900 tracking-wider uppercase">
                  ROSTER
                </h3>
                <div className="flex items-center gap-2">
                  {(["New Jersey", "Pennsylvania", "Staff"] as const).map(
                    (region) => (
                      <button
                        key={region}
                        onClick={() => setRosterRegion(region)}
                        className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                          rosterRegion === region
                            ? "bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white shadow-sm"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        }`}
                      >
                        {region}
                      </button>
                    )
                  )}
                </div>
              </div>

              <button
                onClick={handleExportCSV}
                className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm self-start sm:self-end transition-all active:scale-95"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export CSV</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase text-[10px] tracking-wider">
                    <th className="pb-3 pl-2">AGENT NAME</th>
                    <th className="pb-3">PHONE NUMBER</th>
                    <th className="pb-3">EMAIL ADDRESS</th>
                    <th className="pb-3 pr-2 text-right">LICENSE NUMBER</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {rosterData[rosterRegion].map((agent, idx) => (
                    <tr
                      key={idx}
                      className="hover:bg-slate-50/70 transition-colors"
                    >
                      <td className="py-3.5 pl-2">
                        <div className="flex items-center gap-3">
                          <img
                            src={agent.avatar}
                            alt={agent.name}
                            className="w-8 h-8 rounded-full object-cover border border-slate-200 shadow-2xs"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                                agent.name
                              )}&background=1E293B&color=fff&size=64`;
                            }}
                          />
                          <span className="font-bold text-slate-900">
                            {agent.name}
                          </span>
                        </div>
                      </td>
                      <td className="py-3.5 text-slate-600 font-medium">
                        {agent.phone}
                      </td>
                      <td className="py-3.5 text-slate-600 font-medium">
                        {agent.email}
                      </td>
                      <td className="py-3.5 pr-2 text-right font-mono font-bold text-slate-700">
                        {agent.license}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ========================================================
            TAB 2: AFFILIATES/VENDORS (Mockup Image 2)
        ======================================================== */}
        {activeTab === "affiliates" && (
          <div className="space-y-6 animate-fadeIn">
            {/* Category Filter Pills */}
            <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 flex flex-wrap items-center gap-2">
              {[
                "Mortgages",
                "Real Estate Attorneys",
                "Title Companies",
                "Home Inspectors",
                "Septic Inspectors",
                "Other Vendors",
              ].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setAffiliateCategory(cat)}
                  className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    affiliateCategory === cat
                      ? "bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white shadow-sm"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {affiliateCategory === "Mortgages" ? (
              <div className="space-y-6">
                {/* Featured Partner: Christopher Keelin */}
                <div className="bg-white rounded-[32px] p-6 md:p-7 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                    <div className="flex items-center gap-4">
                      <img
                        src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80"
                        alt="Christopher Keelin"
                        className="w-16 h-16 rounded-2xl object-cover border border-slate-200 shadow-xs"
                      />
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h3 className="text-sm font-black text-slate-900 uppercase tracking-wide">
                            CHRISTOPHER KEELIN
                          </h3>
                          <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                            NMLS ID# 63764
                          </span>
                        </div>
                        <div className="space-y-0.5 text-xs text-slate-600 font-medium">
                          <p className="flex items-center gap-1.5">
                            <Phone className="w-3.5 h-3.5 text-slate-400" />
                            (973) 303-6789
                          </p>
                          <p className="flex items-center gap-1.5">
                            <Mail className="w-3.5 h-3.5 text-slate-400" />
                            christopher.keelin@ccm.com
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* CrossCountry Mortgage Badge */}
                    <div className="flex items-center gap-2.5 self-start sm:self-center bg-slate-50 px-4 py-2.5 rounded-2xl border border-slate-200/80">
                      <div className="w-8 h-8 rounded-full border-2 border-slate-900 flex items-center justify-center font-black text-[10px] text-slate-900">
                        CCM
                      </div>
                      <div className="leading-none">
                        <span className="text-[11px] font-black text-slate-900 tracking-wider block">
                          CROSSCOUNTRY
                        </span>
                        <span className="text-[10px] font-bold text-slate-500 tracking-widest">
                          MORTGAGE
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 pt-2">
                    <button className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-5 py-2 rounded-xl shadow-sm transition-all active:scale-95">
                      Apply Now
                    </button>
                    <button className="bg-slate-600 hover:bg-slate-700 text-white text-xs font-bold px-5 py-2 rounded-xl shadow-sm transition-all active:scale-95">
                      Free Rate Quote
                    </button>
                  </div>
                </div>

                {/* Exclusive Partnership Container */}
                <div className="bg-white rounded-[32px] p-6 md:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 space-y-6">
                  <h4 className="text-xs font-black text-slate-900 tracking-wider uppercase pb-3 border-b border-slate-100">
                    EXCLUSIVE PARTNERSHIP WITH CROSS COUNTRY MORTGAGE
                  </h4>

                  {/* Partner 1: Katie Brantmeyer */}
                  <div className="border border-slate-200/80 rounded-2xl p-6 bg-slate-50/40">
                    <h5 className="text-xs font-black text-slate-900 uppercase tracking-wider mb-4">
                      KATIE BRANTMEYER
                    </h5>

                    <ul className="space-y-2 text-xs text-slate-600 mb-5">
                      {[
                        "Podcast Production — From shooting to editing, we'll help you create impactful episodes that connect with your audience.",
                        "Social Media Content Creation — Engaging posts, visuals, and captions designed to capture attention and grow your following.",
                        "Paid, Lead-Generating Ads — Strategic campaigns that turn clicks into clients.",
                        "Blog Posts — Position yourself as an industry expert with fresh, value-packed content.",
                        "Custom E-Books — Establish yourself as the go-to expert in your SOI with tailored, high-value content.",
                        "Custom Mailers, Flyers & Single Property Sites — Professionally designed marketing materials.",
                      ].map((point, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-indigo-600 mt-0.5 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <button className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-5 py-2 rounded-xl shadow-sm transition-all active:scale-95">
                      Connect With Katie
                    </button>
                  </div>

                  {/* Partner 2: Matt Bernhard */}
                  <div className="border border-slate-200/80 rounded-2xl p-6 bg-slate-50/40">
                    <h5 className="text-xs font-black text-slate-900 uppercase tracking-wider mb-4">
                      MATT BERNHARD
                    </h5>

                    <ul className="space-y-2 text-xs text-slate-600 mb-5">
                      {[
                        "Reignite cold or warm leads using our ISA Team who will Follow-Up — Acting on your behalf, we reconnect with past inquiries.",
                        "Facilitate access to homeowner data — We handle outreach on your behalf, connecting you with potential clients seamlessly.",
                        "Circle Dialing & Open House Follow-ups — Need help reaching out after an open house? We can manage all your calling needs.",
                        "Real-time lead transfer — Once engaged, all lead details are sent directly to you via text and email.",
                      ].map((point, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-indigo-600 mt-0.5 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <button className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-5 py-2 rounded-xl shadow-sm transition-all active:scale-95">
                      Connect With Matt
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100 text-center">
                <h4 className="text-sm font-black text-slate-900 uppercase mb-1">
                  {affiliateCategory}
                </h4>
                <p className="text-xs text-slate-400">
                  Preferred {affiliateCategory.toLowerCase()} directory entries are synced from brokerage administration.
                </p>
              </div>
            )}
          </div>
        )}

        {/* ========================================================
            TAB 3: DISCLAIMERS (Mockup Image 3)
        ======================================================== */}
        {activeTab === "disclaimers" && (
          <div className="bg-white rounded-[32px] p-6 md:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 animate-fadeIn space-y-6">
            <h3 className="text-sm font-black text-slate-900 tracking-wider uppercase pb-3 border-b border-slate-100">
              DISCLAIMERS
            </h3>

            <div className="space-y-5 text-xs text-slate-600 leading-relaxed">
              <div>
                <h4 className="font-black text-slate-900 uppercase mb-0.5">
                  PRINTED MATERIALS:
                </h4>
                <span className="text-[11px] text-slate-400 block mb-1.5">
                  (Flyers, postcards, doorhangers, etc.)
                </span>
                <p>
                  ©2024 Coldwell Banker. All Rights Reserved. Coldwell Banker and the Coldwell Banker logos are trademarks of Coldwell Banker Real Estate LLC. The Coldwell Banker® System is comprised of company owned offices which are owned by a subsidiary of Anywhere Advisors LLC and franchised offices which are independently owned and operated. The Coldwell Banker System fully supports the principles of the Fair Housing Act and the Equal Opportunity Act.
                </p>
              </div>

              <div>
                <h4 className="font-black text-slate-900 uppercase mb-0.5">
                  PRINTED MATERIALS:
                </h4>
                <span className="text-[11px] text-slate-400 block mb-1.5">
                  being distributed to consumers, add the following statement
                </span>
                <p>
                  Not intended as a solicitation if your property is already listed by another broker.
                </p>
              </div>

              <div>
                <h4 className="font-black text-slate-900 uppercase mb-1.5">
                  ADVERTISING
                </h4>
                <p>
                  ©2024 Coldwell Banker. All Rights Reserved. Coldwell Banker and the Coldwell Banker logos are trademarks of Coldwell Banker Real Estate LLC. The Coldwell Banker® System is comprised of company owned offices which are owned by a subsidiary of Anywhere Advisors LLC and franchised offices which are independently owned and operated. The Coldwell Banker System fully supports the principles of the Fair Housing Act and the Equal Opportunity Act.
                </p>
              </div>

              <div>
                <h4 className="font-black text-slate-900 uppercase mb-1">
                  STATIONERY & SIGNAGE
                </h4>
                <p>Owned by a subsidiary of Anywhere Advisors LLC.</p>
              </div>

              <div>
                <h4 className="font-black text-slate-900 uppercase mb-1">
                  BROADCAST COMMUNICATIONS
                </h4>
                <p>
                  Owned by a subsidiary of Anywhere Advisors LLC. Coldwell Banker is a registered service mark owned by Coldwell Banker Real Estate LLC.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            TAB 4: FORMS & DOCUMENTS (Mockup Image 4)
        ======================================================== */}
        {activeTab === "forms" && (
          <div className="bg-white rounded-[32px] p-6 md:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 animate-fadeIn">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
              <h3 className="text-sm font-black text-slate-900 tracking-wider uppercase">
                FORMS & DOCUMENTS
              </h3>
              <button
                onClick={() => setIsDocModalOpen(true)}
                className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm transition-all active:scale-95"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Document</span>
              </button>
            </div>

            {/* Region Filter */}
            <div className="flex items-center gap-2 mb-6">
              {(["New Jersey", "Pennsylvania"] as const).map((region) => (
                <button
                  key={region}
                  onClick={() => setFormsState(region)}
                  className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    formsState === region
                      ? "bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white shadow-sm"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>

            {/* Document Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-5">
              <div className="border border-slate-200/90 rounded-2xl overflow-hidden bg-white shadow-xs hover:shadow-md transition-all group cursor-pointer">
                <div className="h-44 bg-slate-900 relative flex flex-col justify-between p-4 text-white overflow-hidden">
                  <div className="flex items-center gap-1.5 text-[10px] font-black tracking-wider text-slate-300 z-10">
                    <span className="w-4 h-4 rounded bg-white text-slate-900 text-[8px] font-bold flex items-center justify-center">
                      CB
                    </span>
                    <span>ELEVATE</span>
                  </div>
                  <div className="text-center z-10">
                    <span className="text-xs font-black uppercase tracking-wide block">
                      HOME BUYER&apos;S GUIDE
                    </span>
                    <span className="text-[10px] text-slate-300 italic">
                      Presented by Simon Vassalo
                    </span>
                  </div>
                </div>
                <div className="p-3 text-center border-t border-slate-100">
                  <span className="text-xs font-black text-slate-900 uppercase tracking-wider">
                    TITLE NEW
                  </span>
                </div>
              </div>

              {customDocuments
                .filter((d) => d.region === formsState)
                .map((doc) => (
                  <div
                    key={doc.id}
                    className="border border-slate-200/90 rounded-2xl overflow-hidden bg-white shadow-xs hover:shadow-md transition-all group cursor-pointer"
                  >
                    <div className="h-44 bg-slate-900 relative flex flex-col justify-between p-4 text-white overflow-hidden">
                      <div className="flex items-center gap-1.5 text-[10px] font-black tracking-wider text-slate-300 z-10">
                        <span className="w-4 h-4 rounded bg-white text-slate-900 text-[8px] font-bold flex items-center justify-center">
                          CB
                        </span>
                        <span>ELEVATE</span>
                      </div>
                      <div className="text-center z-10">
                        <span className="text-xs font-black uppercase tracking-wide block">
                          {doc.title}
                        </span>
                        <span className="text-[10px] text-slate-300 italic">
                          Presented by {doc.author}
                        </span>
                      </div>
                    </div>
                    <div className="p-3 text-center border-t border-slate-100">
                      <span className="text-xs font-black text-slate-900 uppercase tracking-wider">
                        {doc.title}
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* ========================================================
            TAB 5: OUTREACH COMMITTEE (Mockup Image 5)
        ======================================================== */}
        {activeTab === "outreach" && (
          <div className="space-y-6 animate-fadeIn">
            {/* Committee Members Grid */}
            <div className="bg-white rounded-[32px] p-6 md:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100">
              <h3 className="text-sm font-black text-slate-900 tracking-wider uppercase mb-6 pb-3 border-b border-slate-100">
                COMMITTEE MEMBERS
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {committeeMembers.map((member, idx) => (
                  <div
                    key={idx}
                    className="border border-slate-200/80 rounded-2xl overflow-hidden bg-white hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div className="h-40 bg-slate-900 overflow-hidden">
                      <img
                        src={member.avatar}
                        alt={member.name}
                        className="w-full h-full object-cover object-top"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                            member.name
                          )}&background=1E293B&color=fff&size=256`;
                        }}
                      />
                    </div>
                    <div className="p-4">
                      <h4 className="text-xs font-black text-slate-900 uppercase tracking-tight mb-0.5 truncate">
                        {member.name}
                      </h4>
                      <p className="text-[11px] text-slate-400 font-medium truncate mb-2.5">
                        {member.email}
                      </p>
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Committee Member
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Split: Upcoming Events & Donate QR Code */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left: Upcoming Events */}
              <div className="lg:col-span-8 bg-white rounded-[32px] p-6 md:p-7 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100">
                <div className="flex items-center justify-between mb-5">
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                    UPCOMING EVENTS
                  </h4>
                  <button
                    onClick={() => setIsEventModalOpen(true)}
                    className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-3.5 py-1.5 rounded-xl flex items-center gap-1 shadow-sm"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Event</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {outreachEvents.map((ev) => (
                    <div
                      key={ev.id}
                      className="border border-slate-200/80 rounded-2xl p-4 bg-slate-50/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-slate-950 text-white flex flex-col items-center justify-center shrink-0">
                          <span className="text-sm font-black leading-none">
                            {ev.day}
                          </span>
                          <span className="text-[9px] font-bold uppercase text-slate-300 mt-0.5">
                            {ev.month}
                          </span>
                        </div>
                        <div>
                          <h5 className="text-xs font-black text-slate-900 uppercase mb-0.5">
                            {ev.title}
                          </h5>
                          <p className="text-[11px] text-slate-500 font-medium">
                            {ev.location}
                          </p>
                          <span className="text-[10px] text-slate-400 font-semibold flex items-center gap-1 mt-0.5">
                            <Clock className="w-3 h-3" /> {ev.time}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center">
                        <span className="text-[10px] font-bold text-rose-600 bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-full">
                          {ev.badge}
                        </span>
                        <button className="w-7 h-7 rounded-full border border-rose-200 text-rose-500 flex items-center justify-center hover:bg-rose-50">
                          <Info className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Donate QR Code */}
              <div className="lg:col-span-4 bg-white rounded-[32px] p-6 md:p-7 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 flex flex-col items-center justify-between">
                <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider self-start mb-4">
                  DONATE
                </h4>
                <div className="w-36 h-36 bg-white rounded-2xl border border-slate-200 p-2 flex items-center justify-center">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <rect x="10" y="10" width="25" height="25" rx="3" fill="#0F172A" />
                    <rect x="15" y="15" width="15" height="15" fill="#FFFFFF" />
                    <rect x="19" y="19" width="7" height="7" fill="#0F172A" />
                    <rect x="65" y="10" width="25" height="25" rx="3" fill="#0F172A" />
                    <rect x="70" y="15" width="15" height="15" fill="#FFFFFF" />
                    <rect x="74" y="19" width="7" height="7" fill="#0F172A" />
                    <rect x="10" y="65" width="25" height="25" rx="3" fill="#0F172A" />
                    <rect x="15" y="70" width="15" height="15" fill="#FFFFFF" />
                    <rect x="19" y="74" width="7" height="7" fill="#0F172A" />
                    <rect x="42" y="15" width="8" height="8" fill="#0F172A" />
                    <rect x="42" y="32" width="16" height="8" fill="#0F172A" />
                    <rect x="25" y="45" width="8" height="12" fill="#0F172A" />
                    <rect x="45" y="55" width="18" height="8" fill="#0F172A" />
                    <rect x="70" y="45" width="18" height="8" fill="#0F172A" />
                    <rect x="65" y="65" width="10" height="20" fill="#0F172A" />
                    <rect x="80" y="70" width="8" height="15" fill="#0F172A" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            TAB 6: DOTLOOP (Mockup Image 6)
        ======================================================== */}
        {activeTab === "dotloop" && (
          <div className="bg-white rounded-[32px] p-6 md:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 animate-fadeIn">
            <h3 className="text-sm font-black text-slate-900 tracking-wider uppercase mb-6 pb-3 border-b border-slate-100">
              DOTLOOP SUBMISSION INSTRUCTIONS
            </h3>

            <div className="flex items-center gap-2 mb-10">
              {(["BETA", "NON-BETA"] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setDotloopMode(mode)}
                  className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    dotloopMode === mode
                      ? "bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white shadow-sm"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>

            <div className="py-12 text-center">
              <h4 className="text-sm font-black text-slate-800 uppercase tracking-wider mb-2">
                {dotloopMode === "BETA"
                  ? "BETA DOTLOOP INSTRUCTIONS"
                  : "NON-BETA DOTLOOP INSTRUCTIONS"}
              </h4>
              <p className="text-xs text-slate-400 font-medium max-w-lg mx-auto">
                {dotloopMode === "BETA"
                  ? "Instruction content pending PDF. This section will include step-by-step guidance for agents using the BETA DotLoop workflow."
                  : "Standard legacy DotLoop submission guidelines and checklist for compliance review."}
              </p>
            </div>
          </div>
        )}

        {/* ========================================================
            MODAL 1: ADD DOCUMENT (Forms & Documents Tab)
        ======================================================== */}
        {isDocModalOpen && (
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
            <div className="bg-white rounded-[32px] p-6 md:p-8 max-w-lg w-full shadow-2xl border border-slate-100">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
                <h3 className="text-base font-black text-slate-900 tracking-wide uppercase">
                  ADD FORM / DOCUMENT
                </h3>
                <button
                  type="button"
                  onClick={() => setIsDocModalOpen(false)}
                  className="text-slate-400 hover:text-slate-900 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (docTitle.trim()) {
                    setCustomDocuments((prev) => [
                      ...prev,
                      {
                        id: Date.now().toString(),
                        title: docTitle.trim().toUpperCase(),
                        author: docAuthor.trim() || "Simon Vassalo",
                        region: docRegion,
                      },
                    ]);
                    setFormsState(docRegion);
                  }
                  setDocTitle("");
                  setDocFileName("");
                  setIsDocModalOpen(false);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Document Title
                  </label>
                  <input
                    type="text"
                    value={docTitle}
                    onChange={(e) => setDocTitle(e.target.value)}
                    placeholder="e.g., NJ EXCLUSIVE LISTING PACKET"
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Division / State
                    </label>
                    <select
                      value={docRegion}
                      onChange={(e) =>
                        setDocRegion(
                          e.target.value as "New Jersey" | "Pennsylvania"
                        )
                      }
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800"
                    >
                      <option value="New Jersey">New Jersey</option>
                      <option value="Pennsylvania">Pennsylvania</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Presented By
                    </label>
                    <input
                      type="text"
                      value={docAuthor}
                      onChange={(e) => setDocAuthor(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Document File (PDF / Cover)
                  </label>
                  <div className="flex items-center bg-slate-50 border border-slate-200/90 rounded-2xl overflow-hidden">
                    <label className="bg-slate-200/80 hover:bg-slate-200 text-slate-800 text-xs font-bold px-4 py-2.5 cursor-pointer shrink-0">
                      Choose File
                      <input
                        type="file"
                        onChange={(e) =>
                          setDocFileName(e.target.files?.[0]?.name || "")
                        }
                        className="hidden"
                      />
                    </label>
                    <span className="px-4 text-xs font-medium text-slate-400 truncate">
                      {docFileName || "No file chosen"}
                    </span>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-end gap-2.5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsDocModalOpen(false)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-6 py-2.5 rounded-2xl transition-all"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-6 py-2.5 rounded-2xl shadow-sm transition-all active:scale-95"
                  >
                    Save Document
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ========================================================
            MODAL 2: ADD OUTREACH EVENT (Outreach Committee Tab)
        ======================================================== */}
        {isEventModalOpen && (
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
            <div className="bg-white rounded-[32px] p-6 md:p-8 max-w-lg w-full shadow-2xl border border-slate-100">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
                <h3 className="text-base font-black text-slate-900 tracking-wide uppercase">
                  ADD OUTREACH EVENT
                </h3>
                <button
                  type="button"
                  onClick={() => setIsEventModalOpen(false)}
                  className="text-slate-400 hover:text-slate-900 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (evTitle.trim()) {
                    setOutreachEvents((prev) => [
                      ...prev,
                      {
                        id: Date.now().toString(),
                        day: evDay.trim() || "15",
                        month: evMonth.trim().toUpperCase() || "OCT",
                        title: evTitle.trim().toUpperCase(),
                        location: `Location: ${evLocation.trim()}`,
                        time: evTime.trim() || "12:00 - 13:00",
                        badge: evDaysLeft.trim().toUpperCase() || "5 DAYS",
                      },
                    ]);
                  }
                  setEvTitle("");
                  setIsEventModalOpen(false);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Event Title
                  </label>
                  <input
                    type="text"
                    value={evTitle}
                    onChange={(e) => setEvTitle(e.target.value)}
                    placeholder="e.g., HAPPY HOMES CHARITY DRIVE"
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                    required
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Day
                    </label>
                    <input
                      type="text"
                      value={evDay}
                      onChange={(e) => setEvDay(e.target.value)}
                      placeholder="08"
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-3.5 py-2.5 text-xs font-medium text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Month
                    </label>
                    <input
                      type="text"
                      value={evMonth}
                      onChange={(e) => setEvMonth(e.target.value)}
                      placeholder="SEP"
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-3.5 py-2.5 text-xs font-medium text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Countdown
                    </label>
                    <input
                      type="text"
                      value={evDaysLeft}
                      onChange={(e) => setEvDaysLeft(e.target.value)}
                      placeholder="2 DAYS"
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-3.5 py-2.5 text-xs font-medium text-slate-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Time
                    </label>
                    <input
                      type="text"
                      value={evTime}
                      onChange={(e) => setEvTime(e.target.value)}
                      placeholder="12:00 - 13:00"
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Location
                    </label>
                    <input
                      type="text"
                      value={evLocation}
                      onChange={(e) => setEvLocation(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                    />
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-end gap-2.5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsEventModalOpen(false)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-6 py-2.5 rounded-2xl transition-all"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-6 py-2.5 rounded-2xl shadow-sm transition-all active:scale-95"
                  >
                    Add Event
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
