"use client";

import React, { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import {
  Search,
  Plus,
  Home,
  Layers,
  Building,
  MessageSquare,
  FileText,
  Download,
  X,
  ChevronDown,
  User,
  CheckCircle2,
  Calendar,
  DollarSign,
  Tag,
  MapPin,
} from "lucide-react";

type BackstageTab = "exclusive" | "wants" | "brands" | "feedback";

export default function BackstagePassPage() {
  const [activeTab, setActiveTab] = useState<BackstageTab>("exclusive");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterState, setFilterState] = useState("All States");
  const [filterCounty, setFilterCounty] = useState("All Counties");
  const [filterStatus, setFilterStatus] = useState("All Statuses");
  const [sortPrice, setSortPrice] = useState("None");
  const [sortDate, setSortDate] = useState("None");

  // Selected note modal state for "View Note" button in Wants & Need
  const [selectedNote, setSelectedNote] = useState<{
    buyer: string;
    location: string;
    note: string;
  } | null>(null);

  // Contextual Add Modal state
  const [activeModal, setActiveModal] = useState<BackstageTab | null>(null);

  // Listing modal fields (Exclusive & Brands)
  const [listingTitle, setListingTitle] = useState("");
  const [listingPrice, setListingPrice] = useState("");
  const [listingPropertyType, setListingPropertyType] = useState("SINGLE FAMILY");
  const [listingStatus, setListingStatus] = useState("ACTIVE");
  const [listingBedrooms, setListingBedrooms] = useState("");
  const [listingBathrooms, setListingBathrooms] = useState("");
  const [listingAcreage, setListingAcreage] = useState("");
  const [listingGarage, setListingGarage] = useState("Yes");
  const [listingAgent, setListingAgent] = useState("Simon Vassalo");
  const [listingImageName, setListingImageName] = useState("");

  // Wants & Need modal fields
  const [wnState, setWnState] = useState("NEW JERSEY");
  const [wnBudget, setWnBudget] = useState("");
  const [wnFinancing, setWnFinancing] = useState("Conventional");
  const [wnLocation, setWnLocation] = useState("");
  const [wnBedrooms, setWnBedrooms] = useState("");
  const [wnBathrooms, setWnBathrooms] = useState("");
  const [wnAcreage, setWnAcreage] = useState("N/A");
  const [wnNote, setWnNote] = useState("");
  const [wnAgent, setWnAgent] = useState("Caitlin S. Parenteau");

  // Updates & Feedback modal fields
  const [fbTitle, setFbTitle] = useState("");
  const [fbAuthor, setFbAuthor] = useState("Brittany Schoonover");
  const [fbStatus, setFbStatus] = useState("PENDING");
  const [fbBody, setFbBody] = useState("");
  const [fbAttachment, setFbAttachment] = useState("");

  // Tab 1: Exclusive Listings Data (Image 1)
  const [exclusiveListings, setExclusiveListings] = useState([
    {
      id: "ex-1",
      title: "70 MATTISON RD. FRANKFORD, NJ",
      listPrice: "$680,000",
      numericPrice: 680000,
      bedrooms: "5",
      bathrooms: "3",
      acreage: "3.31",
      garage: "Yes",
      agent: "Simon Vassalo",
      agentAvatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
      image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800&q=80",
      badges: [{ label: "EXCLUSIVE", bg: "bg-black/90 text-white" }],
      category: "",
    },
    {
      id: "ex-2",
      title: "25 STILLWATER RD. FREDON, NJA",
      listPrice: "$1,750,000",
      numericPrice: 1750000,
      bedrooms: "4",
      bathrooms: "4",
      acreage: "7.37",
      garage: "Yes",
      agent: "Gretchen Torres",
      agentAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      badges: [
        { label: "EXCLUSIVE", bg: "bg-black/90 text-white" },
        { label: "SINGLE FAMILY", bg: "bg-[#2563EB] text-white" },
        { label: "ACTIVE", bg: "bg-[#16A34A] text-white" },
      ],
      category: "",
    },
    {
      id: "ex-3",
      title: "341 MOUNT HERMON RD. HOPE, NJ",
      listPrice: "$860,000",
      numericPrice: 860000,
      acreage: "54.96",
      agent: "Maria McDonough",
      agentAvatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
      badges: [
        { label: "EXCLUSIVE", bg: "bg-black/90 text-white" },
        { label: "LAND", bg: "bg-[#0284C7] text-white" },
        { label: "ACTIVE", bg: "bg-[#16A34A] text-white" },
      ],
      category: "TESTING",
    },
  ]);

  // Tab 2: Wants & Need Data (Image 2)
  const [wantsAndNeeds, setWantsAndNeeds] = useState([
    {
      id: "wn-1",
      role: "BUYER",
      state: "NEW JERSEY",
      budget: "$450,000",
      financingType: "Conventional",
      location: "Hunterdon, Warren & Sussex Counties",
      bedrooms: "3",
      bathrooms: "1",
      acreage: "N/A",
      note: "Pre-approved buyer searching for starter home in scenic North Jersey. Flexible on move-in date.",
      agent: "Caitlin S. Parenteau",
      agentAvatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=200&q=80",
    },
    {
      id: "wn-2",
      role: "BUYER",
      state: "NEW JERSEY",
      budget: "$525,000",
      financingType: "Conventional",
      location: "Randolph, Rockaway, Denville, Roxbury, Mt Arlington, Netcong",
      bedrooms: "2",
      bathrooms: "1",
      acreage: "N/A",
      note: "Prefers townhouse, condo, or manageable single-family home near transit lines to Midtown Direct.",
      agent: "Caitlin S. Parenteau",
      agentAvatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=200&q=80",
    },
    {
      id: "wn-3",
      role: "BUYER",
      state: "NEW JERSEY",
      budget: "$500,000",
      financingType: "CASH",
      location: "Newton, Dover, Sussex County",
      bedrooms: "3",
      bathrooms: "1",
      acreage: "N/A",
      note: "Cash investor with proof of funds ready for immediate transaction. Seeking single family or duplex.",
      agent: "Brie Parker",
      agentAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    },
    {
      id: "wn-4",
      role: "BUYER",
      state: "NEW JERSEY",
      budget: "$350,000",
      financingType: "CASH",
      location: "Newton, Stillwater, Fredon, Hampton Twp",
      bedrooms: "2",
      bathrooms: "1",
      acreage: "N/A",
      note: "Cash buyer looking for fixer-upper or estate sale. Can waive inspection contingency if required.",
      agent: "Brie Parker",
      agentAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    },
    {
      id: "wn-5",
      role: "BUYER",
      state: "NEW JERSEY",
      budget: "$400,000",
      financingType: "CASH",
      location: "Newton, Stillwater, Fredon, Hampton Twp, Wantage",
      bedrooms: "3",
      bathrooms: "1",
      acreage: "2 acres or more",
      note: "Cash buyer requiring private lot of at least 2 acres for workshop/pole barn construction.",
      agent: "Brie Parker",
      agentAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    },
  ]);

  // Tab 3: Brands Listings Data (Image 3)
  const [brandsListings, setBrandsListings] = useState([
    {
      id: "br-1",
      title: "MOUNT VERNON RD. BLAIRSTOWN, NJ",
      listPrice: "$900,000",
      acreage: "100.3",
      agent: "Simon Vassalo",
      agentAvatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
      image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80",
      badges: [
        { label: "LAND", bg: "bg-[#0284C7] text-white" },
        { label: "UNDER CONTRACT", bg: "bg-[#F59E0B] text-white" },
      ],
    },
    {
      id: "br-2",
      title: "20 CRESTVIEW LN. SPARTA, NJ",
      listPrice: "$1,200,000",
      bedrooms: "5",
      bathrooms: "5",
      acreage: "5.43",
      garage: "No",
      agent: "Simon Vassalo",
      agentAvatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
      badges: [{ label: "ACTIVE", bg: "bg-[#16A34A] text-white" }],
    },
    {
      id: "br-3",
      title: "35 HILLSIDE AVE. NETCONG, NJ",
      listPrice: "$619,000",
      bedrooms: "4",
      bathrooms: "2",
      acreage: "0.18",
      garage: "No",
      agent: "Simon Vassalo",
      agentAvatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
      image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80",
      badges: [{ label: "ACTIVE", bg: "bg-[#16A34A] text-white" }],
    },
    {
      id: "br-4",
      title: "6 BARRY LN. NEWTON, NJ",
      listPrice: "$525,000",
      bedrooms: "4",
      bathrooms: "3",
      acreage: "0.32",
      garage: "Yes",
      agent: "Carly Restrepo",
      agentAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
      badges: [{ label: "ACTIVE", bg: "bg-[#16A34A] text-white" }],
    },
    {
      id: "br-5",
      title: "250 WOODCLIFF AVE. LITTLE FALLS, NJ",
      listPrice: "$490,000",
      bedrooms: "3",
      bathrooms: "1",
      acreage: "0.15",
      garage: "No",
      agent: "Brie Parker",
      agentAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      image: "https://images.unsplash.com/photo-1598228723793-52759bba239c?auto=format&fit=crop&w=800&q=80",
      badges: [{ label: "ACTIVE", bg: "bg-[#16A34A] text-white" }],
    },
  ]);

  // Tab 4: Updates & Feedback Data (Image 4)
  const [feedbacks, setFeedbacks] = useState([
    {
      id: "fb-1",
      author: "Brittany Schoonover",
      date: "Dec 08, 2025",
      status: "PENDING",
      title: "SHOULD ADD AI AUTOMATION",
      body: "the system should add AI automations",
      attachmentName: "UgUeS0nYq2mN0HIX6M2e...",
      avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=200&q=80",
    },
  ]);

  return (
    <div className="min-h-screen bg-[#EDF2F7] flex p-3 md:p-5 select-none font-sans">
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0 px-2 md:px-5">
        {/* Top Header */}
        <Header
          title="BACKSTAGE PASS"
          subtitle="Exclusive internal listings, verified buyers' criteria, brand network inventory, and advisor feedback"
        />

        {/* Filters Top Bar (Exact fields from Mockup Images 1-4) */}
        <div className="bg-white rounded-3xl p-4 md:p-5 mb-6 shadow-sm border border-slate-100 flex flex-wrap items-center gap-3 md:gap-5">
          {/* Filter by State */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500 whitespace-nowrap">Filter by State:</span>
            <div className="relative">
              <select
                value={filterState}
                onChange={(e) => setFilterState(e.target.value)}
                className="bg-slate-50 border border-slate-200/90 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-700 pr-8 appearance-none focus:outline-none"
              >
                <option value="All States">All States</option>
                <option value="New Jersey">New Jersey</option>
                <option value="Pennsylvania">Pennsylvania</option>
                <option value="New York">New York</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Filter by County */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500 whitespace-nowrap">Filter by County:</span>
            <div className="relative">
              <select
                value={filterCounty}
                onChange={(e) => setFilterCounty(e.target.value)}
                className="bg-slate-50 border border-slate-200/90 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-700 pr-8 appearance-none focus:outline-none"
              >
                <option value="All Counties">All Counties</option>
                <option value="Sussex">Sussex</option>
                <option value="Warren">Warren</option>
                <option value="Morris">Morris</option>
                <option value="Hunterdon">Hunterdon</option>
                <option value="Passaic">Passaic</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Filter by Status */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500 whitespace-nowrap">Filter by Status:</span>
            <div className="relative">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="bg-slate-50 border border-slate-200/90 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-700 pr-8 appearance-none focus:outline-none"
              >
                <option value="All Statuses">All Statuses</option>
                <option value="Active">Active</option>
                <option value="Under Contract">Under Contract</option>
                <option value="Pending">Pending</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Sort by Price */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500 whitespace-nowrap">Sort by Price:</span>
            <div className="relative">
              <select
                value={sortPrice}
                onChange={(e) => setSortPrice(e.target.value)}
                className="bg-slate-50 border border-slate-200/90 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-700 pr-8 appearance-none focus:outline-none"
              >
                <option value="None">None</option>
                <option value="Low to High">Low to High</option>
                <option value="High to Low">High to Low</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Sort by Date */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500 whitespace-nowrap">Sort by Date:</span>
            <div className="relative">
              <select
                value={sortDate}
                onChange={(e) => setSortDate(e.target.value)}
                className="bg-slate-50 border border-slate-200/90 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-700 pr-8 appearance-none focus:outline-none"
              >
                <option value="None">None</option>
                <option value="Newest">Newest</option>
                <option value="Oldest">Oldest</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* 4 Tabs Bar (Mockup Images 1-4) */}
        <div className="bg-white rounded-3xl p-2.5 mb-6 shadow-sm border border-slate-100 flex items-center gap-1.5 overflow-x-auto">
          {[
            { key: "exclusive", label: "Exclusive Listings", icon: Home },
            { key: "wants", label: "Wants & Need", icon: Layers },
            { key: "brands", label: "Brands Listings", icon: Building },
            { key: "feedback", label: "Updates & Feedback", icon: MessageSquare },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as BackstageTab)}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-2xl text-xs font-bold transition-all shrink-0 ${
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

        {/* Sub-bar: Search Input & Action Button */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
          <div className="relative flex-1 max-w-xl">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                activeTab === "wants"
                  ? "Search wants & needs..."
                  : activeTab === "feedback"
                  ? "Search feedbacks..."
                  : "Search by title or address..."
              }
              className="w-full bg-white border border-slate-200/90 rounded-2xl pl-11 pr-4 py-2.5 text-xs font-medium text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-slate-400 shadow-sm transition-all"
            />
          </div>

          <button
            onClick={() => setActiveModal(activeTab)}
            className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-5 py-2.5 rounded-2xl flex items-center justify-center gap-2 shadow-sm transition-all active:scale-95 shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>
              {activeTab === "wants" || activeTab === "feedback" ? "Add New" : "Add Listing"}
            </span>
          </button>
        </div>

        {/* ========================================================
            TAB 1: EXCLUSIVE LISTINGS (Mockup Image 1)
        ======================================================== */}
        {activeTab === "exclusive" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
            {exclusiveListings.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-[32px] p-5 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 flex flex-col justify-between hover:shadow-md transition-all group"
              >
                <div>
                  {/* Photo & Badges */}
                  <div className="relative h-48 sm:h-52 w-full rounded-2xl overflow-hidden mb-4 bg-slate-100 shadow-xs">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 z-10 flex flex-wrap gap-1.5">
                      {item.badges.map((b, i) => (
                        <span
                          key={i}
                          className={`text-[9px] font-black tracking-wider uppercase px-2 py-1 rounded-md shadow-xs ${b.bg}`}
                        >
                          {b.label}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Optional Category Tag */}
                  {item.category && (
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">
                      {item.category}
                    </span>
                  )}

                  {/* Title & Price */}
                  <h3 className="text-xs font-black text-slate-900 tracking-tight uppercase leading-snug mb-1">
                    {item.title}
                  </h3>
                  <div className="text-xs text-slate-500 font-medium mb-4">
                    List Price: <span className="font-black text-slate-900">{item.listPrice}</span>
                  </div>

                  {/* Specs Grid */}
                  <div className="grid grid-cols-4 gap-2 pt-3 border-t border-slate-100 text-center">
                    {item.bedrooms && (
                      <div>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                          Bedrooms
                        </span>
                        <span className="text-xs font-black text-slate-800">{item.bedrooms}</span>
                      </div>
                    )}
                    {item.bathrooms && (
                      <div>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                          Bathrooms
                        </span>
                        <span className="text-xs font-black text-slate-800">{item.bathrooms}</span>
                      </div>
                    )}
                    <div>
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                        Acreage
                      </span>
                      <span className="text-xs font-black text-slate-800">{item.acreage}</span>
                    </div>
                    {item.garage && (
                      <div>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                          Garage
                        </span>
                        <span className="text-xs font-black text-slate-800">{item.garage}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Agent Footer */}
                <div className="pt-4 border-t border-slate-100 mt-4 flex items-center gap-2.5">
                  <img
                    src={item.agentAvatar}
                    alt={item.agent}
                    className="w-7 h-7 rounded-full object-cover border border-slate-200 shadow-xs"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                        item.agent
                      )}&background=1E293B&color=fff&size=64`;
                    }}
                  />
                  <span className="text-xs font-bold text-slate-800">{item.agent}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ========================================================
            TAB 2: WANTS & NEED (Mockup Image 2)
        ======================================================== */}
        {activeTab === "wants" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 animate-fadeIn">
            {wantsAndNeeds.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-[32px] p-5 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 flex flex-col justify-between hover:shadow-md transition-all"
              >
                <div>
                  {/* Top Label & State Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-black text-slate-900 tracking-wider">
                      {item.role}
                    </span>
                    <span className="text-[9px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full uppercase tracking-wider">
                      {item.state}
                    </span>
                  </div>

                  {/* Requirements List (Exact fields from Mockup 2) */}
                  <div className="space-y-2 text-xs">
                    <div className="flex items-start justify-between gap-1">
                      <span className="text-slate-400 font-medium">Budget:</span>
                      <span className="font-black text-slate-900">{item.budget}</span>
                    </div>

                    <div className="flex items-start justify-between gap-1">
                      <span className="text-slate-400 font-medium">Financing Type:</span>
                      <span className="font-bold text-slate-800">{item.financingType}</span>
                    </div>

                    <div className="pt-1">
                      <span className="text-slate-400 font-medium block mb-0.5">Location:</span>
                      <p className="text-[11px] font-bold text-slate-800 leading-snug">
                        {item.location}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-slate-400 font-medium">Bedrooms:</span>
                      <span className="font-black text-slate-900">{item.bedrooms}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-slate-400 font-medium">Bathrooms:</span>
                      <span className="font-black text-slate-900">{item.bathrooms}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-slate-400 font-medium">Acreage:</span>
                      <span className="font-black text-slate-900">{item.acreage}</span>
                    </div>

                    {/* View Note Button */}
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-slate-400 font-medium">Notes:</span>
                      <button
                        onClick={() =>
                          setSelectedNote({
                            buyer: item.role,
                            location: item.location,
                            note: item.note,
                          })
                        }
                        className="text-[10px] font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-xl transition-all shadow-2xs"
                      >
                        View Note
                      </button>
                    </div>
                  </div>
                </div>

                {/* Agent Footer */}
                <div className="pt-4 border-t border-slate-100 mt-5 flex items-center gap-2">
                  <img
                    src={item.agentAvatar}
                    alt={item.agent}
                    className="w-6 h-6 rounded-full object-cover border border-slate-200 shadow-xs"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                        item.agent
                      )}&background=1E293B&color=fff&size=64`;
                    }}
                  />
                  <span className="text-[11px] font-bold text-slate-800 truncate">{item.agent}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ========================================================
            TAB 3: BRANDS LISTINGS (Mockup Image 3)
        ======================================================== */}
        {activeTab === "brands" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 animate-fadeIn">
            {brandsListings.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-[32px] p-5 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 flex flex-col justify-between hover:shadow-md transition-all group"
              >
                <div>
                  {/* Photo & Badges */}
                  <div className="relative h-44 w-full rounded-2xl overflow-hidden mb-3 bg-slate-100 shadow-xs">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2.5 left-2.5 z-10 flex flex-wrap gap-1">
                      {item.badges.map((b, i) => (
                        <span
                          key={i}
                          className={`text-[8px] font-black tracking-wider uppercase px-2 py-0.5 rounded shadow-xs ${b.bg}`}
                        >
                          {b.label}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Title & Price */}
                  <h3 className="text-xs font-black text-slate-900 tracking-tight uppercase leading-snug mb-1">
                    {item.title}
                  </h3>
                  <div className="text-xs text-slate-500 font-medium mb-3">
                    List Price: <span className="font-black text-slate-900">{item.listPrice}</span>
                  </div>

                  {/* Specs */}
                  <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100 text-left text-xs">
                    {item.bedrooms && (
                      <div>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                          Bedrooms
                        </span>
                        <span className="text-xs font-black text-slate-800">{item.bedrooms}</span>
                      </div>
                    )}
                    {item.bathrooms && (
                      <div>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                          Bathrooms
                        </span>
                        <span className="text-xs font-black text-slate-800">{item.bathrooms}</span>
                      </div>
                    )}
                    <div>
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                        Acreage
                      </span>
                      <span className="text-xs font-black text-slate-800">{item.acreage}</span>
                    </div>
                    {item.garage && (
                      <div>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                          Garage
                        </span>
                        <span className="text-xs font-black text-slate-800">{item.garage}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Agent Footer */}
                <div className="pt-4 border-t border-slate-100 mt-4 flex items-center gap-2">
                  <img
                    src={item.agentAvatar}
                    alt={item.agent}
                    className="w-6 h-6 rounded-full object-cover border border-slate-200 shadow-xs"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                        item.agent
                      )}&background=1E293B&color=fff&size=64`;
                    }}
                  />
                  <span className="text-[11px] font-bold text-slate-800 truncate">{item.agent}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ========================================================
            TAB 4: UPDATES & FEEDBACK (Mockup Image 4)
        ======================================================== */}
        {activeTab === "feedback" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
            {feedbacks.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-[32px] p-6 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  {/* User Header & Date & Status */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={item.avatar}
                        alt={item.author}
                        className="w-8 h-8 rounded-full object-cover border border-slate-200 shadow-xs"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                            item.author
                          )}&background=1E293B&color=fff&size=64`;
                        }}
                      />
                      <div>
                        <span className="text-xs font-bold text-slate-900 block leading-tight">
                          {item.author}
                        </span>
                        <span className="text-[10px] font-medium text-slate-400">
                          {item.date}
                        </span>
                      </div>
                    </div>

                    <span className="bg-[#FEF3C7] text-[#92400E] text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider shadow-2xs">
                      {item.status}
                    </span>
                  </div>

                  {/* Title & Body */}
                  <h4 className="text-xs font-black text-slate-900 tracking-wide uppercase mb-2">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed mb-6">
                    {item.body}
                  </p>

                  {/* Attachments Section */}
                  <div className="pt-4 border-t border-slate-100">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block mb-2">
                      Attachments (1)
                    </span>
                    <button className="bg-slate-50 hover:bg-slate-100 border border-slate-200/90 text-slate-700 text-xs font-mono px-3.5 py-2 rounded-xl flex items-center gap-2 shadow-xs transition-all active:scale-95">
                      <Download className="w-3.5 h-3.5 text-slate-500" />
                      <span className="truncate max-w-[200px]">{item.attachmentName}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Note Modal for Wants & Need */}
        {selectedNote && (
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
            <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-100">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                <div>
                  <h4 className="text-sm font-black text-slate-900 uppercase">
                    Buyer Client Notes
                  </h4>
                  <span className="text-xs font-medium text-slate-400">
                    {selectedNote.location}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedNote(null)}
                  className="text-slate-400 hover:text-slate-900 p-1 rounded-xl"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100 mb-5">
                {selectedNote.note}
              </p>
              <div className="flex justify-end">
                <button
                  onClick={() => setSelectedNote(null)}
                  className="bg-slate-900 text-white text-xs font-bold px-4 py-2 rounded-xl"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            MODAL 1 & 3: ADD LISTING (Exclusive & Brands)
        ======================================================== */}
        {(activeModal === "exclusive" || activeModal === "brands") && (
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
            <div className="bg-white rounded-[32px] p-6 md:p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-100">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
                <h3 className="text-base font-black text-slate-900 tracking-wide uppercase">
                  {activeModal === "exclusive"
                    ? "ADD EXCLUSIVE LISTING"
                    : "ADD BRAND LISTING"}
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="text-slate-400 hover:text-slate-900 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const priceStr = listingPrice.trim() || "$500,000";
                  const newBadges =
                    activeModal === "exclusive"
                      ? [
                          { label: "EXCLUSIVE", bg: "bg-black/90 text-white" },
                          {
                            label: listingPropertyType,
                            bg: "bg-[#2563EB] text-white",
                          },
                          {
                            label: listingStatus,
                            bg:
                              listingStatus === "ACTIVE"
                                ? "bg-[#16A34A] text-white"
                                : "bg-[#F59E0B] text-white",
                          },
                        ]
                      : [
                          {
                            label: listingPropertyType,
                            bg: "bg-[#0284C7] text-white",
                          },
                          {
                            label: listingStatus,
                            bg:
                              listingStatus === "ACTIVE"
                                ? "bg-[#16A34A] text-white"
                                : "bg-[#F59E0B] text-white",
                          },
                        ];

                  const newItem = {
                    id: Date.now().toString(),
                    title: listingTitle.trim().toUpperCase(),
                    listPrice: priceStr.startsWith("$") ? priceStr : `$${priceStr}`,
                    numericPrice: 500000,
                    bedrooms: listingBedrooms || "3",
                    bathrooms: listingBathrooms || "2",
                    acreage: listingAcreage || "1.0",
                    garage: listingGarage,
                    agent: listingAgent,
                    agentAvatar:
                      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
                    image:
                      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
                    badges: newBadges,
                    category: "",
                  };

                  if (activeModal === "exclusive") {
                    setExclusiveListings((prev) => [newItem, ...prev]);
                  } else {
                    setBrandsListings((prev) => [newItem, ...prev]);
                  }

                  setListingTitle("");
                  setListingPrice("");
                  setListingBedrooms("");
                  setListingBathrooms("");
                  setListingAcreage("");
                  setListingImageName("");
                  setActiveModal(null);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Property Address / Title
                  </label>
                  <input
                    type="text"
                    value={listingTitle}
                    onChange={(e) => setListingTitle(e.target.value)}
                    placeholder="e.g., 125 OAK RIDGE RD. SPARTA, NJ"
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      List Price
                    </label>
                    <input
                      type="text"
                      value={listingPrice}
                      onChange={(e) => setListingPrice(e.target.value)}
                      placeholder="$680,000"
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Property Type
                    </label>
                    <select
                      value={listingPropertyType}
                      onChange={(e) => setListingPropertyType(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 focus:outline-none focus:border-slate-400"
                    >
                      <option value="SINGLE FAMILY">SINGLE FAMILY</option>
                      <option value="LAND">LAND</option>
                      <option value="COMMERCIAL">COMMERCIAL</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Status
                    </label>
                    <select
                      value={listingStatus}
                      onChange={(e) => setListingStatus(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 focus:outline-none focus:border-slate-400"
                    >
                      <option value="ACTIVE">ACTIVE</option>
                      <option value="UNDER CONTRACT">UNDER CONTRACT</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Bedrooms
                    </label>
                    <input
                      type="text"
                      value={listingBedrooms}
                      onChange={(e) => setListingBedrooms(e.target.value)}
                      placeholder="4"
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-3.5 py-2 text-xs font-medium text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Bathrooms
                    </label>
                    <input
                      type="text"
                      value={listingBathrooms}
                      onChange={(e) => setListingBathrooms(e.target.value)}
                      placeholder="3"
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-3.5 py-2 text-xs font-medium text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Acreage
                    </label>
                    <input
                      type="text"
                      value={listingAcreage}
                      onChange={(e) => setListingAcreage(e.target.value)}
                      placeholder="2.50"
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-3.5 py-2 text-xs font-medium text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Garage
                    </label>
                    <select
                      value={listingGarage}
                      onChange={(e) => setListingGarage(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-3.5 py-2 text-xs font-bold text-slate-800"
                    >
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Assigned Agent
                    </label>
                    <input
                      type="text"
                      value={listingAgent}
                      onChange={(e) => setListingAgent(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Property Photo
                    </label>
                    <div className="flex items-center bg-slate-50 border border-slate-200/90 rounded-2xl overflow-hidden">
                      <label className="bg-slate-200/80 hover:bg-slate-200 text-slate-800 text-xs font-bold px-3.5 py-2.5 cursor-pointer shrink-0">
                        Choose File
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) =>
                            setListingImageName(e.target.files?.[0]?.name || "")
                          }
                          className="hidden"
                        />
                      </label>
                      <span className="px-3 text-xs font-medium text-slate-400 truncate">
                        {listingImageName || "No file chosen"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-end gap-2.5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-6 py-2.5 rounded-2xl transition-all"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-6 py-2.5 rounded-2xl shadow-sm transition-all active:scale-95"
                  >
                    Save Listing
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ========================================================
            MODAL 2: ADD WANTS & NEED
        ======================================================== */}
        {activeModal === "wants" && (
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
            <div className="bg-white rounded-[32px] p-6 md:p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-100">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
                <h3 className="text-base font-black text-slate-900 tracking-wide uppercase">
                  ADD BUYER WANTS & NEED
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="text-slate-400 hover:text-slate-900 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setWantsAndNeeds((prev) => [
                    {
                      id: Date.now().toString(),
                      role: "BUYER",
                      state: wnState,
                      budget: wnBudget.trim() || "$450,000",
                      financingType: wnFinancing,
                      location: wnLocation.trim() || "Sussex County",
                      bedrooms: wnBedrooms || "3",
                      bathrooms: wnBathrooms || "1",
                      acreage: wnAcreage || "N/A",
                      note: wnNote.trim() || "Verified buyer criteria.",
                      agent: wnAgent,
                      agentAvatar:
                        "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=200&q=80",
                    },
                    ...prev,
                  ]);
                  setWnBudget("");
                  setWnLocation("");
                  setWnBedrooms("");
                  setWnBathrooms("");
                  setWnNote("");
                  setActiveModal(null);
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      State
                    </label>
                    <select
                      value={wnState}
                      onChange={(e) => setWnState(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800"
                    >
                      <option value="NEW JERSEY">NEW JERSEY</option>
                      <option value="PENNSYLVANIA">PENNSYLVANIA</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Budget
                    </label>
                    <input
                      type="text"
                      value={wnBudget}
                      onChange={(e) => setWnBudget(e.target.value)}
                      placeholder="$500,000"
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Financing Type
                    </label>
                    <select
                      value={wnFinancing}
                      onChange={(e) => setWnFinancing(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800"
                    >
                      <option value="Conventional">Conventional</option>
                      <option value="CASH">CASH</option>
                      <option value="FHA / VA">FHA / VA</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Target Location / Towns
                  </label>
                  <input
                    type="text"
                    value={wnLocation}
                    onChange={(e) => setWnLocation(e.target.value)}
                    placeholder="e.g., Newton, Stillwater, Fredon, Hampton Twp"
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                    required
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Bedrooms
                    </label>
                    <input
                      type="text"
                      value={wnBedrooms}
                      onChange={(e) => setWnBedrooms(e.target.value)}
                      placeholder="3"
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Bathrooms
                    </label>
                    <input
                      type="text"
                      value={wnBathrooms}
                      onChange={(e) => setWnBathrooms(e.target.value)}
                      placeholder="1"
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Acreage
                    </label>
                    <input
                      type="text"
                      value={wnAcreage}
                      onChange={(e) => setWnAcreage(e.target.value)}
                      placeholder="N/A"
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Agent Name
                  </label>
                  <input
                    type="text"
                    value={wnAgent}
                    onChange={(e) => setWnAgent(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Buyer Notes
                  </label>
                  <textarea
                    rows={3}
                    value={wnNote}
                    onChange={(e) => setWnNote(e.target.value)}
                    placeholder="Enter specific buyer requirements or timeline..."
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-3 text-xs font-medium text-slate-800"
                  />
                </div>

                <div className="pt-4 flex items-center justify-end gap-2.5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-6 py-2.5 rounded-2xl transition-all"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-6 py-2.5 rounded-2xl shadow-sm transition-all active:scale-95"
                  >
                    Save Requirement
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ========================================================
            MODAL 4: ADD UPDATE & FEEDBACK
        ======================================================== */}
        {activeModal === "feedback" && (
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
            <div className="bg-white rounded-[32px] p-6 md:p-8 max-w-lg w-full shadow-2xl border border-slate-100">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
                <h3 className="text-base font-black text-slate-900 tracking-wide uppercase">
                  ADD UPDATE & FEEDBACK
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="text-slate-400 hover:text-slate-900 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (fbTitle.trim()) {
                    setFeedbacks((prev) => [
                      {
                        id: Date.now().toString(),
                        author: fbAuthor,
                        date: "Nov 27, 2026",
                        status: fbStatus,
                        title: fbTitle.trim().toUpperCase(),
                        body: fbBody.trim() || "Submitted feedback item.",
                        attachmentName: fbAttachment || "Attachment_Document.pdf",
                        avatar:
                          "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=200&q=80",
                      },
                      ...prev,
                    ]);
                  }
                  setFbTitle("");
                  setFbBody("");
                  setFbAttachment("");
                  setActiveModal(null);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Feedback Title
                  </label>
                  <input
                    type="text"
                    value={fbTitle}
                    onChange={(e) => setFbTitle(e.target.value)}
                    placeholder="Enter feedback title..."
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Submitted By
                    </label>
                    <input
                      type="text"
                      value={fbAuthor}
                      onChange={(e) => setFbAuthor(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Status
                    </label>
                    <select
                      value={fbStatus}
                      onChange={(e) => setFbStatus(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800"
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="IN REVIEW">IN REVIEW</option>
                      <option value="RESOLVED">RESOLVED</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    value={fbBody}
                    onChange={(e) => setFbBody(e.target.value)}
                    placeholder="Describe update or feature feedback..."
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
                          setFbAttachment(e.target.files?.[0]?.name || "")
                        }
                        className="hidden"
                      />
                    </label>
                    <span className="px-4 text-xs font-medium text-slate-400 truncate">
                      {fbAttachment || "No file chosen"}
                    </span>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-end gap-2.5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-6 py-2.5 rounded-2xl transition-all"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-6 py-2.5 rounded-2xl shadow-sm transition-all active:scale-95"
                  >
                    Submit Feedback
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
