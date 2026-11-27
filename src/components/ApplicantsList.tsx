"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Phone, MessageSquare, MapPin, Bed, Maximize2, MoreHorizontal } from "lucide-react";

interface TeamListing {
  id: string;
  price: string;
  address: string;
  sqft: string;
  beds: string;
  date: string;
  agent: {
    name: string;
    avatarColor: string;
  };
  imageBg: string;
}

const teamListings: TeamListing[] = [
  {
    id: "1",
    price: "$5,000,000",
    address: "686 Marco Extensions Apt. 862, Arvelberg, Czech Republic",
    sqft: "120 sqt.",
    beds: "2 Bed",
    date: "12/12/2024 12:32 PM",
    agent: {
      name: "John Doe",
      avatarColor: "from-slate-700 to-slate-900",
    },
    imageBg: "bg-gradient-to-tr from-sky-700 via-slate-600 to-amber-700",
  },
  {
    id: "2",
    price: "$5,000,000",
    address: "686 Marco Extensions Apt. 862, Arvelberg, Czech Republic",
    sqft: "120 sqt.",
    beds: "2 Bed",
    date: "12/12/2024 12:32 PM",
    agent: {
      name: "John Doe",
      avatarColor: "from-blue-700 to-slate-900",
    },
    imageBg: "bg-gradient-to-tr from-stone-700 via-amber-800 to-slate-800",
  },
  {
    id: "3",
    price: "$5,000,000",
    address: "686 Marco Extensions Apt. 862, Arvelberg, Czech Republic",
    sqft: "120 sqt.",
    beds: "2 Bed",
    date: "12/12/2024 12:32 PM",
    agent: {
      name: "John Doe",
      avatarColor: "from-slate-700 to-slate-900",
    },
    imageBg: "bg-gradient-to-tr from-emerald-800 via-slate-700 to-blue-900",
  },
];

export default function ApplicantsList() {
  const [calledId, setCalledId] = useState<string | null>(null);

  return (
    <div className="bg-white rounded-[32px] p-6 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 flex-1 flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h3 className="text-[15px] font-bold text-slate-900 tracking-tight">
            Team Listings
          </h3>
          <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
            3 Properties
          </span>
        </div>
        <button
          className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors"
          title="Listing options"
        >
          <MoreHorizontal className="w-4 h-4 stroke-[2]" />
        </button>
      </div>

      {/* Listings Rows */}
      <div className="flex flex-col gap-4">
        {teamListings.map((item) => (
          <div
            key={item.id}
            className="p-2.5 rounded-2xl hover:bg-slate-50/70 transition-all duration-200 border border-transparent hover:border-slate-100 group"
          >
            <div className="flex items-center gap-3">
              {/* Property Image Thumbnail */}
              <div
                className={`relative w-20 h-16 rounded-xl ${item.imageBg} shrink-0 overflow-hidden shadow-xs flex items-center justify-center`}
              >
                {/* Visual architectural rendering SVG matching mockup 2 */}
                <svg
                  viewBox="0 0 80 64"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full object-cover"
                >
                  <rect width="80" height="64" fill="#94A3B8" />
                  {/* Sky */}
                  <rect width="80" height="38" fill="#7DD3FC" />
                  {/* Lawn */}
                  <rect y="44" width="80" height="20" fill="#4ADE80" />
                  {/* House Base */}
                  <rect x="14" y="24" width="52" height="26" fill="#F8FAFC" rx="2" />
                  {/* Roof */}
                  <path d="M10 24L40 10L70 24H10Z" fill="#334155" />
                  <path d="M22 24L34 14L46 24H22Z" fill="#475569" />
                  {/* Windows & Doors */}
                  <rect x="20" y="28" width="10" height="10" fill="#93C5FD" rx="1" />
                  <rect x="50" y="28" width="10" height="10" fill="#93C5FD" rx="1" />
                  <rect x="36" y="34" width="8" height="16" fill="#1E293B" rx="1" />
                </svg>
              </div>

              {/* Property Info */}
              <div className="flex-1 min-w-0">
                {/* Price */}
                <h4 className="text-[15px] font-extrabold text-[#0B2545] leading-none mb-1">
                  {item.price}
                </h4>

                {/* Address */}
                <p className="text-[11px] text-slate-500 font-medium truncate mb-1.5" title={item.address}>
                  {item.address}
                </p>

                {/* Specs pill badges */}
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded-md">
                    {item.sqft}
                  </span>
                  <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded-md">
                    {item.beds}
                  </span>
                </div>

                {/* Date */}
                <span className="text-[10px] text-slate-400 font-medium block">
                  {item.date}
                </span>
              </div>

              {/* Right Side: Agent Pill & Quick Actions */}
              <div className="flex flex-col items-end gap-2 shrink-0">
                {/* John Doe Agent Pill matching mockup 2 */}
                <div className="bg-slate-100/90 hover:bg-slate-200/80 px-2.5 py-1 rounded-full flex items-center gap-1.5 text-[11px] font-bold text-slate-700 shadow-xs cursor-pointer transition-colors">
                  <div className="w-5 h-5 rounded-full bg-slate-900 text-white text-[9px] font-bold flex items-center justify-center shrink-0">
                    JD
                  </div>
                  <span>{item.agent.name}</span>
                </div>

                {/* Action buttons matching current UI */}
                <div className="flex items-center gap-1">
                  <button
                    onClick={() =>
                      setCalledId(calledId === item.id ? null : item.id)
                    }
                    className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                      calledId === item.id
                        ? "bg-emerald-500 text-white"
                        : "text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                    }`}
                    title={`Call Agent`}
                  >
                    <Phone className="w-3 h-3 stroke-[2]" />
                  </button>
                  <button
                    className="w-6 h-6 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                    title={`Message Agent`}
                  >
                    <MessageSquare className="w-3 h-3 stroke-[2]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
