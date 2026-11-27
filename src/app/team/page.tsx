"use client";

import React, { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import {
  Users,
  Mail,
  Phone,
  MessageSquare,
  FileText,
  CreditCard,
  Plus,
  Search,
  X,
  Upload,
  User,
} from "lucide-react";

interface TeamMember {
  id: string;
  name: string;
  division: "New Jersey Division" | "Pensylvania Division";
  email: string;
  phone: string;
  avatarUrl: string;
  specialty: string;
}

const initialTeamMembers: TeamMember[] = [
  // ===============================
  // NEW JERSEY DIVISION (Mockup 1)
  // ===============================
  {
    id: "nj-1",
    name: "Gretchen Torres",
    division: "New Jersey Division",
    email: "gretchen.t@scgroup.com",
    phone: "+1 (555) 349-8120",
    avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    specialty: "Luxury Residential & Estates",
  },
  {
    id: "nj-2",
    name: "Caitlin Mccall",
    division: "New Jersey Division",
    email: "caitlin.m@scgroup.com",
    phone: "+1 (555) 781-4432",
    avatarUrl: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80",
    specialty: "Commercial Acquisition",
  },
  {
    id: "nj-3",
    name: "Carly Restrepo",
    division: "New Jersey Division",
    email: "carly.r@scgroup.com",
    phone: "+1 (555) 290-7819",
    avatarUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
    specialty: "High-Volume Real Estate Transactions",
  },
  {
    id: "nj-4",
    name: "Christopher Derosa",
    division: "New Jersey Division",
    email: "christopher.d@scgroup.com",
    phone: "+1 (555) 891-2309",
    avatarUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
    specialty: "Private Client Advisory",
  },
  {
    id: "nj-5",
    name: "Cynthia Chase",
    division: "New Jersey Division",
    email: "cynthia.c@scgroup.com",
    phone: "+1 (555) 492-8172",
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
    specialty: "Suburban Developments",
  },
  {
    id: "nj-6",
    name: "Tammy Deller",
    division: "New Jersey Division",
    email: "tammy.d@scgroup.com",
    phone: "+1 (555) 834-0928",
    avatarUrl: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=400&q=80",
    specialty: "Client Negotiations",
  },
  {
    id: "nj-7",
    name: "Marina Adamo",
    division: "New Jersey Division",
    email: "marina.a@scgroup.com",
    phone: "+1 (555) 120-4928",
    avatarUrl: "https://images.unsplash.com/photo-1573497019236-17f8177b81e8?auto=format&fit=crop&w=400&q=80",
    specialty: "Buyer Representative",
  },
  {
    id: "nj-8",
    name: "Brie Parker",
    division: "New Jersey Division",
    email: "brie.p@scgroup.com",
    phone: "+1 (555) 902-3841",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    specialty: "Investment Properties",
  },

  // ===============================
  // PENSYLVANIA DIVISION (Mockup 2)
  // ===============================
  {
    id: "pa-1",
    name: "Carol Serrano",
    division: "Pensylvania Division",
    email: "carol.s@scgroup.com",
    phone: "+1 (555) 672-8819",
    avatarUrl: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=400&q=80",
    specialty: "Historic & Metro Properties",
  },
  {
    id: "pa-2",
    name: "Marisol Sharpless",
    division: "Pensylvania Division",
    email: "marisol.s@scgroup.com",
    phone: "+1 (555) 381-9921",
    avatarUrl: "https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?auto=format&fit=crop&w=400&q=80",
    specialty: "Condominium Portfolios",
  },
  {
    id: "pa-3",
    name: "Antoinette Codrington",
    division: "Pensylvania Division",
    email: "antoinette.c@scgroup.com",
    phone: "+1 (555) 782-9901",
    avatarUrl: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=400&q=80",
    specialty: "Exclusive Listing Representation",
  },
  {
    id: "pa-4",
    name: "Nick Leeson",
    division: "Pensylvania Division",
    email: "nick.l@scgroup.com",
    phone: "+1 (555) 441-2910",
    avatarUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
    specialty: "Commercial & Corporate Relocations",
  },
  {
    id: "pa-5",
    name: "Daniela Morua",
    division: "Pensylvania Division",
    email: "daniela.m@scgroup.com",
    phone: "+1 (555) 892-3401",
    avatarUrl: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80",
    specialty: "Property Portfolio Advisory",
  },
  {
    id: "pa-6",
    name: "Brianna Farley",
    division: "Pensylvania Division",
    email: "brianna.f@scgroup.com",
    phone: "+1 (555) 551-7823",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    specialty: "New Home Construction",
  },
];

export default function TeamPage() {
  const [members, setMembers] = useState<TeamMember[]>(initialTeamMembers);
  const [selectedDivision, setSelectedDivision] = useState<string>("New Jersey Division");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeAction, setActiveAction] = useState<{ id: string; action: string } | null>(null);

  // Add Member Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [selectedStates, setSelectedStates] = useState<string[]>(["New Jersey"]);
  const [selectedOffices, setSelectedOffices] = useState<string[]>(["Augusta"]);
  const [emailAddress, setEmailAddress] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [licenseNumber, setLicenseNumber] = useState("");
  const [officeAddress, setOfficeAddress] = useState("");
  const [facebookLink, setFacebookLink] = useState("");
  const [linkedinLink, setLinkedinLink] = useState("");
  const [instagramLink, setInstagramLink] = useState("");
  const [websiteLink, setWebsiteLink] = useState("");
  const [role, setRole] = useState("Manager");
  const [outreachCommittee, setOutreachCommittee] = useState(false);
  const [uploadedAvatar, setUploadedAvatar] = useState<string | null>(null);

  const toggleState = (state: string) => {
    setSelectedStates((prev) =>
      prev.includes(state) ? prev.filter((s) => s !== state) : [...prev, state]
    );
  };

  const toggleOffice = (office: string) => {
    setSelectedOffices((prev) =>
      prev.includes(office) ? prev.filter((o) => o !== office) : [...prev, office]
    );
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setUploadedAvatar(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) return;
    const division: "New Jersey Division" | "Pensylvania Division" =
      selectedStates.includes("Pennsylvania") && !selectedStates.includes("New Jersey")
        ? "Pensylvania Division"
        : "New Jersey Division";
    const newMember: TeamMember = {
      id: `new-${Date.now()}`,
      name: fullName.trim(),
      division,
      email: emailAddress.trim() || "agent@scgroup.com",
      phone: phoneNumber.trim() || "+1 (555) 000-0000",
      avatarUrl:
        uploadedAvatar ||
        `https://ui-avatars.com/api/?name=${encodeURIComponent(
          fullName.trim()
        )}&background=0F172A&color=fff&size=256&bold=true`,
      specialty: role,
    };
    setMembers((prev) => [newMember, ...prev]);
    setFullName("");
    setEmailAddress("");
    setPhoneNumber("");
    setLicenseNumber("");
    setOfficeAddress("");
    setFacebookLink("");
    setLinkedinLink("");
    setInstagramLink("");
    setWebsiteLink("");
    setRole("Manager");
    setOutreachCommittee(false);
    setUploadedAvatar(null);
    setIsAddModalOpen(false);
  };

  const filtered = members.filter((member) => {
    const matchesDiv =
      selectedDivision === "All Divisions" || member.division === selectedDivision;
    const matchesSearch =
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDiv && matchesSearch;
  });

  const njCount = members.filter((m) => m.division === "New Jersey Division").length;
  const paCount = members.filter((m) => m.division === "Pensylvania Division").length;

  return (
    <div className="min-h-screen bg-[#EDF2F7] flex p-3 md:p-5 select-none font-sans">
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0 px-2 md:px-5">
        <Header
          title="Team Directory"
          subtitle="Explore regional division officers, listing representatives, and managing agents"
        />

        {/* Top Control Bar with Mockup Style */}
        <div className="bg-white rounded-3xl p-4 md:p-5 mb-6 shadow-sm border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Division Pill Filter (exact match to mockups 1 & 2) */}
          <div className="flex items-center gap-1.5 bg-slate-100/80 p-1.5 rounded-full w-full md:w-auto">
            <button
              onClick={() => setSelectedDivision("New Jersey Division")}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${selectedDivision === "New Jersey Division"
                ? "bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
                }`}
            >
              New Jersey Division ({njCount})
            </button>

            <button
              onClick={() => setSelectedDivision("Pensylvania Division")}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${selectedDivision === "Pensylvania Division"
                ? "bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
                }`}
            >
              Pensylvania Division ({paCount})
            </button>

            <button
              onClick={() => setSelectedDivision("All Divisions")}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${selectedDivision === "All Divisions"
                ? "bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
                }`}
            >
              All ({members.length})
            </button>
          </div>

          {/* Right Controls: Search & Add Member button */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="flex items-center gap-2 bg-slate-50 px-3.5 py-2 rounded-2xl border border-slate-200/70 text-xs w-full md:w-56">
              <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search member..."
                className="bg-transparent w-full focus:outline-none text-slate-800 placeholder:text-slate-400"
              />
            </div>

            <button
              onClick={() => setIsAddModalOpen(true)}
              className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white px-5 py-2.5 rounded-2xl text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 shrink-0 active:scale-95"
              title="Add Member"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Add Member</span>
            </button>
          </div>
        </div>

        {/* Team Members Grid matching exact Mockup cards & Current System Aesthetics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-[28px] p-6 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 flex flex-col items-center text-center hover:shadow-md transition-all duration-200 group"
            >
              {/* Member Portrait Image */}
              <div className="w-28 h-28 rounded-2xl overflow-hidden shadow-sm mb-4 relative bg-slate-100 group-hover:scale-105 transition-transform duration-300 ring-2 ring-slate-100">
                <img
                  src={member.avatarUrl}
                  alt={member.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  onError={(e) => {
                    // Fallback to UI-Avatars if external network is unavailable
                    const target = e.currentTarget;
                    target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                      member.name
                    )}&background=0F172A&color=fff&size=256&bold=true`;
                  }}
                />
              </div>

              {/* Member Name */}
              <h3 className="text-[16px] font-bold text-[#0B2545] tracking-tight leading-snug group-hover:text-indigo-600 transition-colors">
                {member.name}
              </h3>

              {/* Division Label */}
              <span className="text-[12px] font-semibold text-slate-400 mt-1 mb-4">
                {member.division}
              </span>

              {/* 5 Action Icon Buttons Row (exact match to mockups 1 & 2) */}
              <div className="w-full bg-slate-50/90 py-2 px-3 rounded-2xl flex items-center justify-between border border-slate-100/90 shadow-xs">
                {/* 1. Email */}
                <button
                  onClick={() =>
                    setActiveAction({ id: member.id, action: "email" })
                  }
                  className="w-7 h-7 rounded-xl flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:bg-white transition-all shadow-xs"
                  title={`Email ${member.name}`}
                >
                  <Mail className="w-3.5 h-3.5 stroke-[2]" />
                </button>

                {/* 2. Phone */}
                <button
                  onClick={() =>
                    setActiveAction({ id: member.id, action: "call" })
                  }
                  className="w-7 h-7 rounded-xl flex items-center justify-center text-slate-500 hover:text-emerald-600 hover:bg-white transition-all shadow-xs"
                  title={`Call ${member.phone}`}
                >
                  <Phone className="w-3.5 h-3.5 stroke-[2]" />
                </button>

                {/* 3. Listings / ID Card */}
                <button
                  onClick={() =>
                    setActiveAction({ id: member.id, action: "id" })
                  }
                  className="w-7 h-7 rounded-xl flex items-center justify-center text-slate-500 hover:text-blue-600 hover:bg-white transition-all shadow-xs"
                  title="View Listings Portfolio"
                >
                  <CreditCard className="w-3.5 h-3.5 stroke-[2]" />
                </button>

                {/* 4. Chat Message */}
                <button
                  onClick={() =>
                    setActiveAction({ id: member.id, action: "chat" })
                  }
                  className="w-7 h-7 rounded-xl flex items-center justify-center text-slate-500 hover:text-purple-600 hover:bg-white transition-all shadow-xs"
                  title="Direct Message"
                >
                  <MessageSquare className="w-3.5 h-3.5 stroke-[2]" />
                </button>

                {/* 5. Notes / Document */}
                <button
                  onClick={() =>
                    setActiveAction({ id: member.id, action: "doc" })
                  }
                  className="w-7 h-7 rounded-xl flex items-center justify-center text-slate-500 hover:text-amber-600 hover:bg-white transition-all shadow-xs"
                  title="Agent Profile & Notes"
                >
                  <FileText className="w-3.5 h-3.5 stroke-[2]" />
                </button>
              </div>

              {/* Action notification toast when tapped */}
              {activeAction && activeAction.id === member.id && (
                <div className="mt-2 text-[10px] font-bold text-emerald-600 animate-fadeIn">
                  Action triggered: {activeAction.action}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* ========================================================
            ADD TEAM MEMBER MODAL (Mockup)
        ======================================================== */}
        {isAddModalOpen && (
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
            <div className="bg-white rounded-[32px] p-6 md:p-8 max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-100">
              {/* Modal Header */}
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
                <h3 className="text-base font-black text-slate-900 tracking-wide uppercase">
                  ADD TEAM MEMBER
                </h3>
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="text-slate-400 hover:text-slate-900 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                  title="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleAddMember} className="space-y-4">
                {/* Top Grid: Full Name, States, Offices + Upload Image */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                  <div className="md:col-span-9 space-y-4">
                    {/* Full Name */}
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter full name..."
                        className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                        required
                      />
                    </div>

                    {/* Select States & Select Offices */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1.5">
                          Select States
                        </label>
                        <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-3.5 h-32 overflow-y-auto space-y-2">
                          {["New Jersey", "Pennsylvania"].map((st) => (
                            <label
                              key={st}
                              className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer"
                            >
                              <input
                                type="checkbox"
                                checked={selectedStates.includes(st)}
                                onChange={() => toggleState(st)}
                                className="w-4 h-4 rounded border-slate-300 text-slate-900"
                              />
                              <span>{st}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1.5">
                          Select Offices
                        </label>
                        <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-3.5 h-32 overflow-y-auto space-y-2">
                          {["Augusta", "Rockaway", "Stroudsburg"].map((off) => (
                            <label
                              key={off}
                              className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer"
                            >
                              <input
                                type="checkbox"
                                checked={selectedOffices.includes(off)}
                                onChange={() => toggleOffice(off)}
                                className="w-4 h-4 rounded border-slate-300 text-slate-900"
                              />
                              <span>{off}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Upload Image Column */}
                  <div className="md:col-span-3 flex flex-col items-center">
                    <label className="text-xs font-bold text-slate-700 block mb-1.5 self-start md:self-center">
                      Upload Image
                    </label>
                    <div className="relative w-36 h-40 rounded-3xl bg-slate-50 border-2 border-slate-200/90 flex items-center justify-center overflow-hidden">
                      {uploadedAvatar ? (
                        <img
                          src={uploadedAvatar}
                          alt="Uploaded"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <User className="w-16 h-16 text-slate-300 stroke-[1.5]" />
                      )}
                      <label
                        title="Upload Image"
                        className="absolute bottom-2 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white flex items-center justify-center shadow-md cursor-pointer hover:opacity-95"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                </div>

                {/* Email, Phone, License */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={emailAddress}
                      onChange={(e) => setEmailAddress(e.target.value)}
                      placeholder="name@cbrealty.com"
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="text"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="(555) 000-0000"
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      License Number
                    </label>
                    <input
                      type="text"
                      value={licenseNumber}
                      onChange={(e) => setLicenseNumber(e.target.value)}
                      placeholder="License #"
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                    />
                  </div>
                </div>

                {/* Office Address */}
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Office Address
                  </label>
                  <input
                    type="text"
                    value={officeAddress}
                    onChange={(e) => setOfficeAddress(e.target.value)}
                    placeholder="Enter office street address..."
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                  />
                </div>

                {/* Social Links 2x2 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Facebook Link
                    </label>
                    <input
                      type="url"
                      value={facebookLink}
                      onChange={(e) => setFacebookLink(e.target.value)}
                      placeholder="https://facebook.com/..."
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Linkedin Link
                    </label>
                    <input
                      type="url"
                      value={linkedinLink}
                      onChange={(e) => setLinkedinLink(e.target.value)}
                      placeholder="https://linkedin.com/in/..."
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Instagram Link
                    </label>
                    <input
                      type="url"
                      value={instagramLink}
                      onChange={(e) => setInstagramLink(e.target.value)}
                      placeholder="https://instagram.com/..."
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Website Link
                    </label>
                    <input
                      type="url"
                      value={websiteLink}
                      onChange={(e) => setWebsiteLink(e.target.value)}
                      placeholder="https://..."
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                    />
                  </div>
                </div>

                {/* Select Role & Outreach Committee Toggle */}
                <div className="flex flex-wrap items-center gap-6 pt-2">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Select Role
                    </label>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-48 bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 focus:outline-none focus:border-slate-400"
                    >
                      <option value="Manager">Manager</option>
                      <option value="Agent">Agent</option>
                      <option value="Team Lead">Team Lead</option>
                      <option value="Admin">Admin</option>
                    </select>
                  </div>

                  <div className="pt-5 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setOutreachCommittee((v) => !v)}
                      className={`w-11 h-6 rounded-full transition-colors p-0.5 ${
                        outreachCommittee
                          ? "bg-gradient-to-t from-[#1E293B] to-[#4E678D]"
                          : "bg-slate-200"
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                          outreachCommittee ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                    <span className="text-xs font-bold text-slate-700">
                      Outreach Committee
                    </span>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="pt-4 flex justify-end border-t border-slate-100">
                  <button
                    type="submit"
                    className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-8 py-2.5 rounded-2xl shadow-sm transition-all active:scale-95"
                  >
                    Add Member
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
