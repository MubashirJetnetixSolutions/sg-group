"use client";

import React, { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import {
  BookOpen,
  Presentation,
  FileText,
  Image as ImageIcon,
  ShoppingCart,
  Plus,
  Pencil,
  Edit2,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Download,
  Share2,
  CheckCircle2,
  ChevronDown,
  X,
} from "lucide-react";

type TabKey = "training" | "listing" | "marketing" | "logos" | "store";

export default function ElevatedCenterPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("training");
  const [listingSubTab, setListingSubTab] = useState<"default" | "edited">("default");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [marketingOffice, setMarketingOffice] = useState("All Offices");

  // Add New Training Modal State (Image 1)
  const [isTrainingModalOpen, setIsTrainingModalOpen] = useState(false);
  const [trainingTitle, setTrainingTitle] = useState("");
  const [trainingLogoName, setTrainingLogoName] = useState("");
  const [trainingLink, setTrainingLink] = useState("");
  const [trainingDisplayType, setTrainingDisplayType] = useState("Square (Card View)");
  const [customTrainings, setCustomTrainings] = useState<
    { id: string; title: string; link: string }[]
  >([]);

  const handleAddTraining = (e: React.FormEvent) => {
    e.preventDefault();
    if (trainingTitle.trim()) {
      setCustomTrainings((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          title: trainingTitle.trim().toUpperCase(),
          link: trainingLink.trim() || "https://example.com",
        },
      ]);
    }
    setTrainingTitle("");
    setTrainingLogoName("");
    setTrainingLink("");
    setTrainingDisplayType("Square (Card View)");
    setIsTrainingModalOpen(false);
  };

  // Add Upcoming Class Modal State (Image 2)
  const [isClassModalOpen, setIsClassModalOpen] = useState(false);
  const [classTitle, setClassTitle] = useState("");
  const [classDate, setClassDate] = useState("");
  const [classLocation, setClassLocation] = useState("");
  const [classStartTime, setClassStartTime] = useState("");
  const [classEndTime, setClassEndTime] = useState("");
  const [classOffices, setClassOffices] = useState<string[]>(["Augusta"]);
  const [classDetails, setClassDetails] = useState("");
  const [upcomingClasses, setUpcomingClasses] = useState([
    {
      id: "cls-1",
      title: "a class",
      date: "Mar 24, 2026",
      time: "1:00 AM - 2:00 AM",
      location: "some location",
      offices: "Augusta, Rockaway, Stroudsburg",
    },
  ]);

  const toggleClassOffice = (office: string) => {
    setClassOffices((prev) =>
      prev.includes(office) ? prev.filter((o) => o !== office) : [...prev, office]
    );
  };

  const handleSaveClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (classTitle.trim()) {
      setUpcomingClasses((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          title: classTitle.trim(),
          date: classDate || "TBD",
          time:
            classStartTime && classEndTime
              ? `${classStartTime} - ${classEndTime}`
              : "TBD",
          location: classLocation.trim() || "Headquarters",
          offices: classOffices.length > 0 ? classOffices.join(", ") : "All Offices",
        },
      ]);
    }
    setClassTitle("");
    setClassDate("");
    setClassLocation("");
    setClassStartTime("");
    setClassEndTime("");
    setClassOffices(["Augusta"]);
    setClassDetails("");
    setIsClassModalOpen(false);
  };

  // Modal 3: Listing Presentation
  const [isPresentationModalOpen, setIsPresentationModalOpen] = useState(false);
  const [presTitle, setPresTitle] = useState("");
  const [presFileName, setPresFileName] = useState("");
  const [presCategory, setPresCategory] = useState("Default");

  // Modal 4: Marketing Material
  const [isMarketingModalOpen, setIsMarketingModalOpen] = useState(false);
  const [mktTitle, setMktTitle] = useState("");
  const [mktOffice, setMktOffice] = useState("All Offices");
  const [mktFileName, setMktFileName] = useState("");
  const [customMarketingItems, setCustomMarketingItems] = useState<
    { id: string; title: string }[]
  >([]);

  // Modal 5: Logos
  const [isLogoModalOpen, setIsLogoModalOpen] = useState(false);
  const [logoTitle, setLogoTitle] = useState("");
  const [logoFileName, setLogoFileName] = useState("");
  const [logoFormat, setLogoFormat] = useState("PNG");
  const [customLogos, setCustomLogos] = useState<
    { id: string; title: string; format: string }[]
  >([]);

  // Modal 6: Elevated Store
  const [isStoreModalOpen, setIsStoreModalOpen] = useState(false);
  const [storeItemName, setStoreItemName] = useState("");
  const [storeItemPrice, setStoreItemPrice] = useState("");
  const [storeItemCategory, setStoreItemCategory] = useState("Apparel");
  const [storeFileName, setStoreFileName] = useState("");
  const [customStoreItems, setCustomStoreItems] = useState<
    { id: string; name: string; price: string }[]
  >([]);

  // Slides data for Listing Presentation
  const slides = [
    {
      id: 1,
      year: "1906",
      title: "Coldwell Banker Heritage",
      text: "Coldwell Banker® was founded in 1906 when Colbert Coldwell, a young real estate sales associate, observed families trying to piece their lives together following the disastrous San Francisco earthquake.",
      subtext: "Disapproving of sales associates who acquired property from vulnerable sellers, he formed his own company based on honest, knowledgeable service. Joined by Benjamin Banker, they established the gold standard in North American real estate.",
    },
    {
      id: 2,
      year: "Offices",
      title: "Regional Branch Footprint",
      text: "Comprehensive office network spanning New Jersey, Pennsylvania, and regional growth centers.",
      subtext: "Direct coverage across Augusta, Bernardsville, Alpine, Rittenhouse, and Center City corridors.",
    },
    {
      id: 3,
      year: "Roots",
      title: "Commercial & Luxury Heritage",
      text: "Over a century of representing North America's most prestigious architectural landmarks and residential estates.",
      subtext: "Decades of expertise serving high-net-worth investors and institutional acquisitions.",
    },
    {
      id: 4,
      year: "Global",
      title: "Worldwide Referral Network",
      text: "Over 100,000 affiliated agents operating in more than 40 countries across the globe.",
      subtext: "Connecting international luxury capital to local exclusive agency listings.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#EDF2F7] flex p-3 md:p-5 select-none font-sans">
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0 px-2 md:px-5">
        {/* Top Header */}
        <Header
          title="Elevated Center"
          subtitle="Access training materials, presentations, and resources"
        />

        {/* 5 Tab Navigation Pill Bar (Exact match to Mockup Images 1-5) */}
        <div className="bg-white rounded-3xl p-2.5 mb-6 shadow-sm border border-slate-100 flex items-center gap-1.5 overflow-x-auto">
          {[
            { key: "training", label: "Training", icon: BookOpen },
            { key: "listing", label: "Listing Presentation", icon: Presentation },
            { key: "marketing", label: "Marketing Material", icon: FileText },
            { key: "logos", label: "Logos", icon: ImageIcon },
            { key: "store", label: "Elevated Store", icon: ShoppingCart },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as TabKey)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-bold transition-all shrink-0 ${isActive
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
            TAB 1: TRAINING (Mockup 1)
        ======================================================== */}
        {activeTab === "training" && (
          <div className="space-y-6 animate-fadeIn">
            {/* TRAINING RESOURCES */}
            <div className="bg-white rounded-[32px] p-6 md:p-7 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-black text-slate-900 tracking-wider uppercase">
                  Training Resources
                </h3>
                <button
                  onClick={() => setIsTrainingModalOpen(true)}
                  className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm transition-all active:scale-95"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add New</span>
                </button>
              </div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* 1. Google Card */}
                <div className="bg-white border border-slate-200/80 rounded-2xl p-5 flex flex-col items-center justify-between hover:shadow-md transition-all group">
                  <div className="w-full h-24 flex items-center justify-center">
                    {/* Google Logo */}
                    <span className="text-3xl font-black tracking-tight">
                      <span className="text-[#4285F4]">G</span>
                      <span className="text-[#EA4335]">o</span>
                      <span className="text-[#FBBC05]">o</span>
                      <span className="text-[#4285F4]">g</span>
                      <span className="text-[#34A853]">l</span>
                      <span className="text-[#EA4335]">e</span>
                    </span>
                  </div>
                  <div className="pt-3 border-t border-slate-100 w-full text-center">
                    <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                      Google
                    </span>
                  </div>
                </div>

                {/* 2. Canva Training Card */}
                <div className="bg-white border border-slate-200/80 rounded-2xl p-5 flex flex-col items-center justify-between hover:shadow-md transition-all group">
                  <div className="w-full h-24 flex items-center justify-center">
                    {/* Canva Script Logo */}
                    <span className="text-3xl font-black italic bg-gradient-to-r from-[#00C4CC] to-[#7D2AE8] bg-clip-text text-transparent">
                      Canva
                    </span>
                  </div>
                  <div className="pt-3 border-t border-slate-100 w-full text-center">
                    <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                      Canva Training
                    </span>
                  </div>
                </div>

                {/* 3. Facebook Card with Edit/Delete */}
                <div className="bg-white border border-slate-200/80 rounded-2xl p-5 flex items-center justify-between hover:shadow-md transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#1877F2] text-white flex items-center justify-center font-black text-xl shadow-xs">
                      f
                    </div>
                    <span className="text-xs font-bold text-slate-800 tracking-wider">
                      FACEBOOK
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      className="w-8 h-8 rounded-xl border border-slate-200/90 bg-white flex items-center justify-center text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-all shadow-xs active:scale-95"
                      title="Edit"
                    >
                      <Pencil className="w-4 h-4 stroke-[1.8]" />
                    </button>
                    <button
                      className="w-8 h-8 rounded-xl border border-slate-200/90 bg-white flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-all shadow-xs active:scale-95"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4 stroke-[1.8]" />
                    </button>
                  </div>
                </div>

                {/* 4. Test Card with Edit/Delete */}
                <div className="bg-white border border-slate-200/80 rounded-2xl p-5 flex items-center justify-between hover:shadow-md transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#1877F2] text-white flex items-center justify-center font-black text-xl shadow-xs">
                      f
                    </div>
                    <span className="text-xs font-bold text-slate-800 tracking-wider">
                      TEST
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      className="w-8 h-8 rounded-xl border border-slate-200/90 bg-white flex items-center justify-center text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-all shadow-xs active:scale-95"
                      title="Edit"
                    >
                      <Pencil className="w-4 h-4 stroke-[1.8]" />
                    </button>
                    <button
                      className="w-8 h-8 rounded-xl border border-slate-200/90 bg-white flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-all shadow-xs active:scale-95"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4 stroke-[1.8]" />
                    </button>
                  </div>
                </div>

                {customTrainings.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border border-slate-200/80 rounded-2xl p-5 flex flex-col items-center justify-between hover:shadow-md transition-all group"
                  >
                    <div className="w-full h-24 flex items-center justify-center">
                      <BookOpen className="w-10 h-10 text-slate-700" />
                    </div>
                    <div className="pt-3 border-t border-slate-100 w-full text-center">
                      <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                        {item.title}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* UPCOMING CLASSES */}
            <div className="bg-white rounded-[32px] p-6 md:p-7 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-black text-slate-900 tracking-wider uppercase">
                  Upcoming Classes
                </h3>
                <button
                  onClick={() => setIsClassModalOpen(true)}
                  className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm transition-all active:scale-95"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Class</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-100 text-slate-400 font-bold">
                      <th className="pb-3 pl-2">Class</th>
                      <th className="pb-3">Date</th>
                      <th className="pb-3">Time</th>
                      <th className="pb-3">Location</th>
                      <th className="pb-3">Offices</th>
                      <th className="pb-3 pr-2 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {upcomingClasses.map((cls) => (
                      <tr
                        key={cls.id}
                        className="hover:bg-slate-50/70 transition-colors"
                      >
                        <td className="py-4 pl-2 font-bold text-slate-900">
                          {cls.title}
                        </td>
                        <td className="py-4 text-slate-600 font-medium">
                          {cls.date}
                        </td>
                        <td className="py-4 text-slate-600 font-medium">
                          {cls.time}
                        </td>
                        <td className="py-4 text-slate-600 font-medium">
                          {cls.location}
                        </td>
                        <td className="py-4 text-slate-600 font-medium">
                          {cls.offices}
                        </td>
                        <td className="py-4 pr-2 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              className="w-8 h-8 rounded-xl border border-slate-200/90 bg-white flex items-center justify-center text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-all shadow-xs active:scale-95"
                              title="Edit"
                            >
                              <Pencil className="w-4 h-4 stroke-[1.8]" />
                            </button>
                            <button
                              onClick={() =>
                                setUpcomingClasses((prev) =>
                                  prev.filter((c) => c.id !== cls.id)
                                )
                              }
                              className="w-8 h-8 rounded-xl border border-slate-200/90 bg-white flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-all shadow-xs active:scale-95"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4 stroke-[1.8]" />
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
            TAB 2: LISTING PRESENTATION (Mockup 2)
        ======================================================== */}
        {activeTab === "listing" && (
          <div className="bg-white rounded-[32px] p-6 md:p-7 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 animate-fadeIn">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <h3 className="text-sm font-black text-slate-900 tracking-wider uppercase">
                Listing Presentations
              </h3>
              <button
                onClick={() => setIsPresentationModalOpen(true)}
                className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm self-start sm:self-auto"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add New</span>
              </button>
            </div>

            {/* Sub-tabs & Action Buttons */}
            <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setListingSubTab("default")}
                  className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${listingSubTab === "default"
                    ? "bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                >
                  Default
                </button>
                <button
                  onClick={() => setListingSubTab("edited")}
                  className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${listingSubTab === "edited"
                    ? "bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                >
                  Edited Presentation
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  className="w-8 h-8 rounded-xl border border-slate-200/90 bg-white flex items-center justify-center text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-all shadow-xs active:scale-95"
                  title="Edit"
                >
                  <Pencil className="w-4 h-4 stroke-[1.8]" />
                </button>
                <button
                  className="w-8 h-8 rounded-xl border border-slate-200/90 bg-white flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-all shadow-xs active:scale-95"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4 stroke-[1.8]" />
                </button>
              </div>
            </div>

            {/* Presentation Main Viewport / Carousel */}
            <div className="relative w-full rounded-2xl overflow-hidden bg-slate-900 text-white shadow-md mb-6 min-h-[380px] flex items-center justify-between">
              {/* Prev Button */}
              <button
                onClick={() =>
                  setCurrentSlide((prev) => (prev > 0 ? prev - 1 : slides.length - 1))
                }
                className="absolute left-4 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 flex items-center justify-center text-white backdrop-blur-md transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Slide Content */}
              <div className="grid grid-cols-1 lg:grid-cols-12 w-full h-full min-h-[380px]">
                {/* Left Photo of Building & Sign */}
                <div className="lg:col-span-5 relative bg-slate-800 overflow-hidden flex items-center justify-center p-6">
                  <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-900/60 to-transparent z-10" />
                  <div className="relative z-20 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-white text-slate-900 font-black text-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                      CB
                    </div>
                    <span className="text-xs font-black tracking-widest text-slate-300 uppercase block">
                      Coldwell Banker
                    </span>
                    <span className="text-lg font-bold text-white tracking-tight">
                      Elevate Representation
                    </span>
                  </div>
                </div>

                {/* Right Editorial Story matching Mockup 2 */}
                <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-center bg-[#18181B] relative">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-4xl md:text-6xl font-black text-slate-400 tracking-tighter opacity-70">
                      {slides[currentSlide].year}
                    </span>
                    <button className="text-slate-400 hover:text-white p-2">
                      <Maximize2 className="w-5 h-5" />
                    </button>
                  </div>

                  <h3 className="text-lg md:text-xl font-bold text-white mb-3">
                    {slides[currentSlide].title}
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    {slides[currentSlide].text}
                  </p>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {slides[currentSlide].subtext}
                  </p>
                </div>
              </div>

              {/* Next Button */}
              <button
                onClick={() =>
                  setCurrentSlide((prev) => (prev < slides.length - 1 ? prev + 1 : 0))
                }
                className="absolute right-4 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 flex items-center justify-center text-white backdrop-blur-md transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Thumbnail Strip at bottom */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-20 rounded-xl border p-2 flex flex-col justify-between text-left transition-all overflow-hidden ${currentSlide === idx
                    ? "border-slate-900 bg-slate-900 text-white shadow-sm ring-2 ring-slate-900"
                    : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                    }`}
                >
                  <span className="text-xs font-black">{slide.year}</span>
                  <span className="text-[10px] font-bold truncate">{slide.title}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================
            TAB 3: MARKETING MATERIAL (Mockup 3)
        ======================================================== */}
        {activeTab === "marketing" && (
          <div className="bg-white rounded-[32px] p-6 md:p-7 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 animate-fadeIn">
            {/* Header & Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <h3 className="text-sm font-black text-slate-900 tracking-wider uppercase">
                Marketing Material
              </h3>

              <div className="flex items-center gap-3">
                {/* Office Dropdown */}
                <div className="relative">
                  <select
                    value={marketingOffice}
                    onChange={(e) => setMarketingOffice(e.target.value)}
                    className="bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-2 text-xs font-bold text-slate-700 pr-8 appearance-none focus:outline-none"
                  >
                    <option value="All Offices">All Offices</option>
                    <option value="Augusta Office">Augusta Office</option>
                    <option value="Rockaway Office">Rockaway Office</option>
                    <option value="Stroudsburg Office">Stroudsburg Office</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>

                <button
                  onClick={() => setIsMarketingModalOpen(true)}
                  className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add New</span>
                </button>
              </div>
            </div>

            {/* Marketing Items Grid (Exact titles from Mockup 3) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
              {/* Item 1 */}
              <div className="bg-slate-50 border border-slate-200/70 rounded-2xl p-4 flex flex-col justify-between hover:shadow-md transition-all group">
                <div className="h-44 rounded-xl bg-gradient-to-b from-slate-200 to-slate-300 flex items-center justify-center p-3 text-center mb-3">
                  <FileText className="w-8 h-8 text-slate-400" />
                </div>
                <h4 className="text-[11px] font-black text-slate-800 tracking-tight leading-snug uppercase">
                  LUXURY SELLER&apos;S GUIDE (NEW JERSEY)
                </h4>
              </div>

              {/* Item 2 (Featured Photo Cover from Mockup 3) */}
              <div className="bg-slate-900 text-white rounded-2xl p-4 flex flex-col justify-between hover:shadow-lg transition-all group">
                <div className="h-44 rounded-xl relative overflow-hidden bg-slate-800 flex flex-col justify-between p-3 mb-3 shadow-inner">
                  {/* Luxury entrance photo background styling */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80 z-10" />
                  <div className="relative z-20 flex items-center gap-1 text-[10px] font-black tracking-wider text-slate-300">
                    <span className="w-4 h-4 rounded bg-white text-slate-900 text-[8px] font-bold flex items-center justify-center">CB</span>
                    <span>ELEVATE</span>
                  </div>
                  <div className="relative z-20 text-center">
                    <h5 className="text-[11px] font-black tracking-wide uppercase leading-tight">
                      HOME BUYER&apos;S GUIDE
                    </h5>
                    <span className="text-[9px] text-slate-300 italic block mt-0.5">
                      Presented by Simon Vassallo
                    </span>
                  </div>
                </div>
                <h4 className="text-[11px] font-black text-white tracking-tight leading-snug uppercase">
                  HOME-BUYER&apos;S GUIDE (NEW JERSEY)
                </h4>
              </div>

              {/* Item 3 */}
              <div className="bg-slate-50 border border-slate-200/70 rounded-2xl p-4 flex flex-col justify-between hover:shadow-md transition-all group">
                <div className="h-44 rounded-xl bg-gradient-to-b from-slate-200 to-slate-300 flex items-center justify-center p-3 text-center mb-3">
                  <FileText className="w-8 h-8 text-slate-400" />
                </div>
                <h4 className="text-[11px] font-black text-slate-800 tracking-tight leading-snug uppercase">
                  SOME NEW MATERIAL
                </h4>
              </div>

              {/* Item 4 */}
              <div className="bg-slate-50 border border-slate-200/70 rounded-2xl p-4 flex flex-col justify-between hover:shadow-md transition-all group">
                <div className="h-44 rounded-xl bg-gradient-to-b from-slate-200 to-slate-300 flex items-center justify-center p-3 text-center mb-3">
                  <FileText className="w-8 h-8 text-slate-400" />
                </div>
                <h4 className="text-[11px] font-black text-slate-800 tracking-tight leading-snug uppercase">
                  HOME SELLER&apos;S GUIDE (NEW JERSEY)
                </h4>
              </div>

              {/* Item 5 */}
              <div className="bg-slate-50 border border-slate-200/70 rounded-2xl p-4 flex flex-col justify-between hover:shadow-md transition-all group">
                <div className="h-44 rounded-xl bg-gradient-to-b from-slate-200 to-slate-300 flex items-center justify-center p-3 text-center mb-3">
                  <Presentation className="w-8 h-8 text-slate-400" />
                </div>
                <h4 className="text-[11px] font-black text-slate-800 tracking-tight leading-snug uppercase">
                  PERSONALIZED LISTING PRESENTATION (NEW JERSEY)
                </h4>
              </div>

              {/* Item 6 */}
              <div className="bg-slate-50 border border-slate-200/70 rounded-2xl p-4 flex flex-col justify-between hover:shadow-md transition-all group">
                <div className="h-44 rounded-xl bg-gradient-to-b from-slate-200 to-slate-300 flex items-center justify-center p-3 text-center mb-3">
                  <Presentation className="w-8 h-8 text-slate-400" />
                </div>
                <h4 className="text-[11px] font-black text-slate-800 tracking-tight leading-snug uppercase">
                  PERSONALIZED LISTING PRESENTATION (PENNSYLVANIA)
                </h4>
              </div>

              {customMarketingItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-slate-50 border border-slate-200/70 rounded-2xl p-4 flex flex-col justify-between hover:shadow-md transition-all group"
                >
                  <div className="h-44 rounded-xl bg-gradient-to-b from-slate-200 to-slate-300 flex items-center justify-center p-3 text-center mb-3">
                    <FileText className="w-8 h-8 text-slate-400" />
                  </div>
                  <h4 className="text-[11px] font-black text-slate-800 tracking-tight leading-snug uppercase">
                    {item.title}
                  </h4>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================
            TAB 4: LOGOS (Mockup 4)
        ======================================================== */}
        {activeTab === "logos" && (
          <div className="bg-white rounded-[32px] p-6 md:p-7 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 animate-fadeIn">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-black text-slate-900 tracking-wider uppercase">
                Logos
              </h3>
              <button
                onClick={() => setIsLogoModalOpen(true)}
                className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add New</span>
              </button>
            </div>

            {/* Logo Assets Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {/* Asset 1: QR Code Card */}
              <div className="border border-slate-200/80 rounded-2xl p-6 bg-slate-50/60 flex flex-col items-center justify-between hover:shadow-md transition-all">
                <div className="w-36 h-36 bg-white rounded-2xl border border-slate-200 p-2 shadow-xs flex items-center justify-center mb-4">
                  {/* High quality clean vector QR Code */}
                  <svg viewBox="0 0 100 100" className="w-full h-full fill-slate-900">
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
                <span className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3">
                  Agency QR Code Asset
                </span>
                <button className="flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 px-4 py-2 rounded-xl bg-white border border-slate-200">
                  <Download className="w-3.5 h-3.5" />
                  Download PNG
                </button>
              </div>

              {/* Asset 2: CB ELEVATE Metallic Logo Card */}
              <div className="border border-slate-200/80 rounded-2xl p-6 bg-slate-50/60 flex flex-col items-center justify-between hover:shadow-md transition-all">
                <div className="w-56 h-36 bg-gradient-to-r from-slate-400 via-slate-300 to-slate-400 rounded-2xl shadow-sm flex items-center justify-center p-4 mb-4">
                  <div className="flex items-center gap-3 text-white">
                    <div className="w-10 h-10 rounded-xl border-2 border-white flex items-center justify-center font-black text-sm">
                      CB★
                    </div>
                    <span className="text-2xl font-black tracking-widest text-white">
                      ELEVATE
                    </span>
                  </div>
                </div>
                <span className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3">
                  CB ELEVATE Master Logo
                </span>
                <button className="flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 px-4 py-2 rounded-xl bg-white border border-slate-200">
                  <Download className="w-3.5 h-3.5" />
                  Download SVG Vector
                </button>
              </div>

              {customLogos.map((logo) => (
                <div
                  key={logo.id}
                  className="border border-slate-200/80 rounded-2xl p-6 bg-slate-50/60 flex flex-col items-center justify-between hover:shadow-md transition-all"
                >
                  <div className="w-56 h-36 bg-gradient-to-t from-[#1E293B] to-[#4E678D] rounded-2xl shadow-sm flex items-center justify-center p-4 mb-4">
                    <span className="text-lg font-black tracking-widest text-white uppercase">
                      {logo.title}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3">
                    {logo.title}
                  </span>
                  <button className="flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 px-4 py-2 rounded-xl bg-white border border-slate-200">
                    <Download className="w-3.5 h-3.5" />
                    Download {logo.format}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================
            TAB 5: ELEVATED STORE (Mockup 5)
        ======================================================== */}
        {activeTab === "store" && (
          <div className="bg-white rounded-[32px] p-6 md:p-7 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 animate-fadeIn">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-black text-slate-900 tracking-wider uppercase">
                Elevated Store
              </h3>
              <button
                onClick={() => setIsStoreModalOpen(true)}
                className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Items</span>
              </button>
            </div>

            {/* Store Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
              {/* Product 1: Blue Shirt (Exact match to Mockup 5) */}
              <div className="border border-slate-200/80 rounded-2xl p-5 bg-white flex flex-col items-center justify-between hover:shadow-md transition-all group">
                {/* Blue Shirt illustration/rendering */}
                <div className="w-full h-44 rounded-xl bg-slate-50 flex items-center justify-center p-3 mb-4 overflow-hidden">
                  <svg
                    viewBox="0 0 100 120"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-28 h-36"
                  >
                    {/* Collared Blue Business Shirt SVG */}
                    <path
                      d="M30 20 L40 32 L50 25 L60 32 L70 20 L88 35 L76 110 L24 110 L12 35 Z"
                      fill="#38BDF8"
                    />
                    {/* Sleeves */}
                    <path d="M12 35 L2 75 L16 78 L25 45 Z" fill="#0EA5E9" />
                    <path d="M88 35 L98 75 L84 78 L75 45 Z" fill="#0EA5E9" />
                    {/* Collar */}
                    <path d="M40 18 L50 28 L32 28 Z" fill="#BAE6FD" />
                    <path d="M60 18 L50 28 L68 28 Z" fill="#BAE6FD" />
                    {/* Placket & Buttons */}
                    <rect x="47" y="28" width="6" height="82" fill="#0284C7" />
                    <circle cx="50" cy="42" r="1.5" fill="#FFFFFF" />
                    <circle cx="50" cy="58" r="1.5" fill="#FFFFFF" />
                    <circle cx="50" cy="74" r="1.5" fill="#FFFFFF" />
                    <circle cx="50" cy="90" r="1.5" fill="#FFFFFF" />
                    {/* Chest Pocket */}
                    <rect x="28" y="44" width="14" height="16" rx="2" fill="#0284C7" />
                  </svg>
                </div>

                <span className="text-xs font-black text-slate-900 tracking-wider uppercase mb-3">
                  BLUE SHIRT
                </span>

                <button className="w-full py-2 bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-sm active:scale-95">
                  Buy Now
                </button>
              </div>

              {/* Product 2: Elevate Fleece Jacket */}
              <div className="border border-slate-200/80 rounded-2xl p-5 bg-white flex flex-col items-center justify-between hover:shadow-md transition-all group">
                <div className="w-full h-44 rounded-xl bg-slate-50 flex items-center justify-center p-3 mb-4 overflow-hidden">
                  <svg
                    viewBox="0 0 100 120"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-28 h-36"
                  >
                    <path
                      d="M30 20 L50 30 L70 20 L90 35 L80 110 L20 110 L10 35 Z"
                      fill="#1E293B"
                    />
                    <path d="M10 35 L0 75 L14 78 L22 45 Z" fill="#0F172A" />
                    <path d="M90 35 L100 75 L86 78 L78 45 Z" fill="#0F172A" />
                    {/* Zipper */}
                    <line x1="50" y1="30" x2="50" y2="110" stroke="#94A3B8" strokeWidth="2" />
                    {/* Logo embroidery */}
                    <circle cx="34" cy="46" r="4" fill="#38BDF8" />
                  </svg>
                </div>

                <span className="text-xs font-black text-slate-900 tracking-wider uppercase mb-3">
                  FLEECE JACKET
                </span>

                <button className="w-full py-2 bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-sm active:scale-95">
                  Buy Now
                </button>
              </div>

              {/* Product 3: Executive Leather Padfolio */}
              <div className="border border-slate-200/80 rounded-2xl p-5 bg-white flex flex-col items-center justify-between hover:shadow-md transition-all group">
                <div className="w-full h-44 rounded-xl bg-slate-50 flex items-center justify-center p-3 mb-4 overflow-hidden">
                  <svg
                    viewBox="0 0 100 120"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-28 h-36"
                  >
                    <rect x="22" y="20" width="56" height="80" rx="6" fill="#451A03" />
                    <rect x="25" y="22" width="50" height="76" rx="4" fill="#78350F" />
                    <rect x="46" y="22" width="8" height="76" fill="#451A03" />
                    {/* Metal clip */}
                    <rect x="42" y="20" width="16" height="6" rx="2" fill="#D97706" />
                  </svg>
                </div>

                <span className="text-xs font-black text-slate-900 tracking-wider uppercase mb-3">
                  LEATHER PADFOLIO
                </span>

                <button className="w-full py-2 bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-sm active:scale-95">
                  Buy Now
                </button>
              </div>

              {/* Product 4: SC Group Enamel Pin */}
              <div className="border border-slate-200/80 rounded-2xl p-5 bg-white flex flex-col items-center justify-between hover:shadow-md transition-all group">
                <div className="w-full h-44 rounded-xl bg-slate-50 flex items-center justify-center p-3 mb-4 overflow-hidden">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-amber-400 via-amber-200 to-amber-500 shadow-lg flex items-center justify-center p-1">
                    <div className="w-16 h-16 rounded-full bg-[#001D4A] flex items-center justify-center text-amber-300 font-black text-xs text-center leading-none">
                      SC★<br />ELEVATE
                    </div>
                  </div>
                </div>

                <span className="text-xs font-black text-slate-900 tracking-wider uppercase mb-3">
                  GOLD LAPEL PIN
                </span>

                <button className="w-full py-2 bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-sm active:scale-95">
                  Buy Now
                </button>
              </div>

              {customStoreItems.map((item) => (
                <div
                  key={item.id}
                  className="border border-slate-200/80 rounded-2xl p-5 bg-white flex flex-col items-center justify-between hover:shadow-md transition-all group"
                >
                  <div className="w-full h-44 rounded-xl bg-slate-50 flex items-center justify-center p-3 mb-4">
                    <ShoppingCart className="w-12 h-12 text-slate-400" />
                  </div>
                  <span className="text-xs font-black text-slate-900 tracking-wider uppercase mb-1">
                    {item.name}
                  </span>
                  {item.price && (
                    <span className="text-[11px] font-bold text-slate-500 mb-3">
                      {item.price}
                    </span>
                  )}
                  <button className="w-full py-2 bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white rounded-xl text-xs font-bold transition-all shadow-sm active:scale-95">
                    Buy Now
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================
            MODAL 1: ADD NEW TRAINING (Image 1)
        ======================================================== */}
        {isTrainingModalOpen && (
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
            <div className="bg-white rounded-[32px] p-6 md:p-8 max-w-lg w-full shadow-2xl border border-slate-100">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
                <h3 className="text-base font-black text-slate-900 tracking-wide uppercase">
                  ADD NEW TRAINING
                </h3>
                <button
                  type="button"
                  onClick={() => setIsTrainingModalOpen(false)}
                  className="text-slate-400 hover:text-slate-900 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                  title="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleAddTraining} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Title
                  </label>
                  <input
                    type="text"
                    value={trainingTitle}
                    onChange={(e) => setTrainingTitle(e.target.value)}
                    placeholder="Enter training title..."
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Logo
                  </label>
                  <div className="flex items-center bg-slate-50 border border-slate-200/90 rounded-2xl overflow-hidden">
                    <label className="bg-slate-200/80 hover:bg-slate-200 text-slate-800 text-xs font-bold px-4 py-2.5 cursor-pointer transition-colors shrink-0">
                      Choose File
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          setTrainingLogoName(e.target.files?.[0]?.name || "")
                        }
                        className="hidden"
                      />
                    </label>
                    <span className="px-4 text-xs font-medium text-slate-400 truncate">
                      {trainingLogoName || "No file chosen"}
                    </span>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Link
                  </label>
                  <input
                    type="url"
                    value={trainingLink}
                    onChange={(e) => setTrainingLink(e.target.value)}
                    placeholder="https://example.com"
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-slate-400"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Display Type
                  </label>
                  <select
                    value={trainingDisplayType}
                    onChange={(e) => setTrainingDisplayType(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 focus:outline-none focus:border-slate-400"
                  >
                    <option value="Square (Card View)">Square (Card View)</option>
                    <option value="Compact (Row View)">Compact (Row View)</option>
                  </select>
                </div>

                <div className="pt-4 flex items-center justify-end gap-2.5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsTrainingModalOpen(false)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-6 py-2.5 rounded-2xl transition-all"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-6 py-2.5 rounded-2xl shadow-sm transition-all active:scale-95"
                  >
                    Add Training
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ========================================================
            MODAL 2: ADD UPCOMING CLASS (Image 2)
        ======================================================== */}
        {isClassModalOpen && (
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
            <div className="bg-white rounded-[32px] p-6 md:p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-100">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
                <h3 className="text-base font-black text-slate-900 tracking-wide uppercase">
                  ADD UPCOMING CLASS
                </h3>
                <button
                  type="button"
                  onClick={() => setIsClassModalOpen(false)}
                  className="text-slate-400 hover:text-slate-900 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                  title="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveClass} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Class Title
                  </label>
                  <input
                    type="text"
                    value={classTitle}
                    onChange={(e) => setClassTitle(e.target.value)}
                    placeholder="Enter class title..."
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Date
                    </label>
                    <input
                      type="date"
                      value={classDate}
                      onChange={(e) => setClassDate(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Location
                    </label>
                    <input
                      type="text"
                      value={classLocation}
                      onChange={(e) => setClassLocation(e.target.value)}
                      placeholder="Headquarters, office, or custom location"
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-slate-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Start Time
                    </label>
                    <input
                      type="time"
                      value={classStartTime}
                      onChange={(e) => setClassStartTime(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      End Time
                    </label>
                    <input
                      type="time"
                      value={classEndTime}
                      onChange={(e) => setClassEndTime(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Offices (Multi Select)
                  </label>
                  <div className="flex flex-wrap gap-2 bg-slate-50 border border-slate-200/90 rounded-2xl p-3">
                    {["Augusta", "Rockaway", "Stroudsburg"].map((office) => {
                      const active = classOffices.includes(office);
                      return (
                        <button
                          key={office}
                          type="button"
                          onClick={() => toggleClassOffice(office)}
                          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                            active
                              ? "bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white shadow-xs"
                              : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                          }`}
                        >
                          {office}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Class Details
                  </label>
                  <textarea
                    rows={3}
                    value={classDetails}
                    onChange={(e) => setClassDetails(e.target.value)}
                    placeholder="Enter class details..."
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-3 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                  />
                </div>

                <div className="pt-4 flex items-center justify-end gap-2.5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsClassModalOpen(false)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-6 py-2.5 rounded-2xl transition-all"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-6 py-2.5 rounded-2xl shadow-sm transition-all active:scale-95"
                  >
                    Save Class
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ========================================================
            MODAL 3: ADD LISTING PRESENTATION
        ======================================================== */}
        {isPresentationModalOpen && (
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
            <div className="bg-white rounded-[32px] p-6 md:p-8 max-w-lg w-full shadow-2xl border border-slate-100">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
                <h3 className="text-base font-black text-slate-900 tracking-wide uppercase">
                  ADD LISTING PRESENTATION
                </h3>
                <button
                  type="button"
                  onClick={() => setIsPresentationModalOpen(false)}
                  className="text-slate-400 hover:text-slate-900 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setPresTitle("");
                  setPresFileName("");
                  setIsPresentationModalOpen(false);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Presentation Title
                  </label>
                  <input
                    type="text"
                    value={presTitle}
                    onChange={(e) => setPresTitle(e.target.value)}
                    placeholder="Enter presentation title..."
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Presentation Type
                  </label>
                  <select
                    value={presCategory}
                    onChange={(e) => setPresCategory(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 focus:outline-none focus:border-slate-400"
                  >
                    <option value="Default">Default</option>
                    <option value="Edited Presentation">Edited Presentation</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Presentation Deck / Slides (PDF or Images)
                  </label>
                  <div className="flex items-center bg-slate-50 border border-slate-200/90 rounded-2xl overflow-hidden">
                    <label className="bg-slate-200/80 hover:bg-slate-200 text-slate-800 text-xs font-bold px-4 py-2.5 cursor-pointer transition-colors shrink-0">
                      Choose File
                      <input
                        type="file"
                        onChange={(e) =>
                          setPresFileName(e.target.files?.[0]?.name || "")
                        }
                        className="hidden"
                      />
                    </label>
                    <span className="px-4 text-xs font-medium text-slate-400 truncate">
                      {presFileName || "No file chosen"}
                    </span>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-end gap-2.5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsPresentationModalOpen(false)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-6 py-2.5 rounded-2xl transition-all"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-6 py-2.5 rounded-2xl shadow-sm transition-all active:scale-95"
                  >
                    Save Presentation
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ========================================================
            MODAL 4: ADD MARKETING MATERIAL
        ======================================================== */}
        {isMarketingModalOpen && (
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
            <div className="bg-white rounded-[32px] p-6 md:p-8 max-w-lg w-full shadow-2xl border border-slate-100">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
                <h3 className="text-base font-black text-slate-900 tracking-wide uppercase">
                  ADD MARKETING MATERIAL
                </h3>
                <button
                  type="button"
                  onClick={() => setIsMarketingModalOpen(false)}
                  className="text-slate-400 hover:text-slate-900 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (mktTitle.trim()) {
                    setCustomMarketingItems((prev) => [
                      ...prev,
                      {
                        id: Date.now().toString(),
                        title: mktTitle.trim().toUpperCase(),
                      },
                    ]);
                  }
                  setMktTitle("");
                  setMktFileName("");
                  setIsMarketingModalOpen(false);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Material Title
                  </label>
                  <input
                    type="text"
                    value={mktTitle}
                    onChange={(e) => setMktTitle(e.target.value)}
                    placeholder="e.g., LUXURY BUYER'S GUIDE (NEW JERSEY)"
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Select Office
                  </label>
                  <select
                    value={mktOffice}
                    onChange={(e) => setMktOffice(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 focus:outline-none focus:border-slate-400"
                  >
                    <option value="All Offices">All Offices</option>
                    <option value="Augusta Office">Augusta Office</option>
                    <option value="Rockaway Office">Rockaway Office</option>
                    <option value="Stroudsburg Office">Stroudsburg Office</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Cover Image / PDF Document
                  </label>
                  <div className="flex items-center bg-slate-50 border border-slate-200/90 rounded-2xl overflow-hidden">
                    <label className="bg-slate-200/80 hover:bg-slate-200 text-slate-800 text-xs font-bold px-4 py-2.5 cursor-pointer transition-colors shrink-0">
                      Choose File
                      <input
                        type="file"
                        onChange={(e) =>
                          setMktFileName(e.target.files?.[0]?.name || "")
                        }
                        className="hidden"
                      />
                    </label>
                    <span className="px-4 text-xs font-medium text-slate-400 truncate">
                      {mktFileName || "No file chosen"}
                    </span>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-end gap-2.5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsMarketingModalOpen(false)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-6 py-2.5 rounded-2xl transition-all"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-6 py-2.5 rounded-2xl shadow-sm transition-all active:scale-95"
                  >
                    Add Material
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ========================================================
            MODAL 5: ADD NEW LOGO
        ======================================================== */}
        {isLogoModalOpen && (
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
            <div className="bg-white rounded-[32px] p-6 md:p-8 max-w-lg w-full shadow-2xl border border-slate-100">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
                <h3 className="text-base font-black text-slate-900 tracking-wide uppercase">
                  ADD NEW LOGO
                </h3>
                <button
                  type="button"
                  onClick={() => setIsLogoModalOpen(false)}
                  className="text-slate-400 hover:text-slate-900 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (logoTitle.trim()) {
                    setCustomLogos((prev) => [
                      ...prev,
                      {
                        id: Date.now().toString(),
                        title: logoTitle.trim(),
                        format: logoFormat,
                      },
                    ]);
                  }
                  setLogoTitle("");
                  setLogoFileName("");
                  setIsLogoModalOpen(false);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Asset Name
                  </label>
                  <input
                    type="text"
                    value={logoTitle}
                    onChange={(e) => setLogoTitle(e.target.value)}
                    placeholder="e.g., CB ELEVATE Brand Mark"
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    File Format
                  </label>
                  <select
                    value={logoFormat}
                    onChange={(e) => setLogoFormat(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 focus:outline-none focus:border-slate-400"
                  >
                    <option value="PNG">PNG</option>
                    <option value="SVG Vector">SVG Vector</option>
                    <option value="EPS">EPS</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Logo Asset File
                  </label>
                  <div className="flex items-center bg-slate-50 border border-slate-200/90 rounded-2xl overflow-hidden">
                    <label className="bg-slate-200/80 hover:bg-slate-200 text-slate-800 text-xs font-bold px-4 py-2.5 cursor-pointer transition-colors shrink-0">
                      Choose File
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          setLogoFileName(e.target.files?.[0]?.name || "")
                        }
                        className="hidden"
                      />
                    </label>
                    <span className="px-4 text-xs font-medium text-slate-400 truncate">
                      {logoFileName || "No file chosen"}
                    </span>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-end gap-2.5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsLogoModalOpen(false)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-6 py-2.5 rounded-2xl transition-all"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-6 py-2.5 rounded-2xl shadow-sm transition-all active:scale-95"
                  >
                    Add Logo
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ========================================================
            MODAL 6: ADD STORE ITEM
        ======================================================== */}
        {isStoreModalOpen && (
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
            <div className="bg-white rounded-[32px] p-6 md:p-8 max-w-lg w-full shadow-2xl border border-slate-100">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
                <h3 className="text-base font-black text-slate-900 tracking-wide uppercase">
                  ADD STORE ITEM
                </h3>
                <button
                  type="button"
                  onClick={() => setIsStoreModalOpen(false)}
                  className="text-slate-400 hover:text-slate-900 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (storeItemName.trim()) {
                    setCustomStoreItems((prev) => [
                      ...prev,
                      {
                        id: Date.now().toString(),
                        name: storeItemName.trim().toUpperCase(),
                        price: storeItemPrice.trim(),
                      },
                    ]);
                  }
                  setStoreItemName("");
                  setStoreItemPrice("");
                  setStoreFileName("");
                  setIsStoreModalOpen(false);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Item Name
                  </label>
                  <input
                    type="text"
                    value={storeItemName}
                    onChange={(e) => setStoreItemName(e.target.value)}
                    placeholder="e.g., ELEVATE POLO SHIRT"
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Price
                    </label>
                    <input
                      type="text"
                      value={storeItemPrice}
                      onChange={(e) => setStoreItemPrice(e.target.value)}
                      placeholder="$45.00"
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Category
                    </label>
                    <select
                      value={storeItemCategory}
                      onChange={(e) => setStoreItemCategory(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 focus:outline-none focus:border-slate-400"
                    >
                      <option value="Apparel">Apparel</option>
                      <option value="Accessories">Accessories</option>
                      <option value="Marketing Gear">Marketing Gear</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Product Image
                  </label>
                  <div className="flex items-center bg-slate-50 border border-slate-200/90 rounded-2xl overflow-hidden">
                    <label className="bg-slate-200/80 hover:bg-slate-200 text-slate-800 text-xs font-bold px-4 py-2.5 cursor-pointer transition-colors shrink-0">
                      Choose File
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          setStoreFileName(e.target.files?.[0]?.name || "")
                        }
                        className="hidden"
                      />
                    </label>
                    <span className="px-4 text-xs font-medium text-slate-400 truncate">
                      {storeFileName || "No file chosen"}
                    </span>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-end gap-2.5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsStoreModalOpen(false)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-6 py-2.5 rounded-2xl transition-all"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-6 py-2.5 rounded-2xl shadow-sm transition-all active:scale-95"
                  >
                    Add Item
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
