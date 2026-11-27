"use client";

import React, { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import {
  CalendarDays,
  Clock,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Printer,
  ChevronDown,
  X,
  Check,
} from "lucide-react";

type CalendarTab = "floor_time" | "office_events" | "classes";

interface FloorSlotSelection {
  id: string;
  day: number;
  monthLabel: string;
  slot: string;
  office: string;
}

export default function CalendarPage() {
  const [activeTab, setActiveTab] = useState<CalendarTab>("floor_time");
  const [selectedOffice, setSelectedOffice] = useState("Augusta");
  const [monthIndex, setMonthIndex] = useState(11); // 11 = December (0-indexed)
  const [year, setYear] = useState(2026);
  const [selectedSlots, setSelectedSlots] = useState<FloorSlotSelection[]>([]);

  const monthNames = [
    "JANUARY",
    "FEBRUARY",
    "MARCH",
    "APRIL",
    "MAY",
    "JUNE",
    "JULY",
    "AUGUST",
    "SEPTEMBER",
    "OCTOBER",
    "NOVEMBER",
    "DECEMBER",
  ];

  const currentMonthLabel = `${monthNames[monthIndex]} ${year}`;
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, monthIndex, 1).getDay(); // 0 = Sun, 2 = Tue for Dec 2026
  const totalCells = Math.ceil((firstDayOfWeek + daysInMonth) / 7) * 7;
  const trailingEmpty = totalCells - (firstDayOfWeek + daysInMonth);

  const timeSlots = ["9-12 PM", "12-3 PM", "3-6 PM"];

  const handlePrevMonth = () => {
    if (monthIndex === 0) {
      setMonthIndex(11);
      setYear((y) => y - 1);
    } else {
      setMonthIndex((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (monthIndex === 11) {
      setMonthIndex(0);
      setYear((y) => y + 1);
    } else {
      setMonthIndex((m) => m + 1);
    }
  };

  const toggleSlot = (day: number, slot: string) => {
    const id = `${selectedOffice}-${year}-${monthIndex}-${day}-${slot}`;
    setSelectedSlots((prev) => {
      const exists = prev.some((s) => s.id === id);
      if (exists) {
        return prev.filter((s) => s.id !== id);
      }
      return [
        ...prev,
        {
          id,
          day,
          monthLabel: currentMonthLabel,
          slot,
          office: selectedOffice,
        },
      ];
    });
  };

  const isSlotSelected = (day: number, slot: string) => {
    const id = `${selectedOffice}-${year}-${monthIndex}-${day}-${slot}`;
    return selectedSlots.some((s) => s.id === id);
  };

  const officeSelections = selectedSlots.filter(
    (s) => s.office === selectedOffice
  );

  // Tab 2: Office Events Data (Mockup Image 2)
  const officeEvents = [
    {
      id: "ev-1",
      title: "Happy Homes Project Meeting",
      dateTime: "2025-09-08 • 12:00 - 13:00",
      location: "Location TBD",
    },
    {
      id: "ev-2",
      title: "Elevated Mastermind",
      dateTime: "2025-10-08 • 12:00 - 13:00",
      location: "Location TBD",
    },
    {
      id: "ev-3",
      title: "new title",
      dateTime: "2025-12-13 • 01:00 - 02:00",
      location: "Location TBD",
    },
    {
      id: "ev-4",
      title: "Testing Event with individual",
      dateTime: "2025-12-16 • 01:00 - 02:00",
      location: "Location TBD",
    },
    {
      id: "ev-5",
      title: "Testing Event with everyone",
      dateTime: "2025-12-19 • 01:00 - 02:00",
      location: "Location TBD",
    },
    {
      id: "ev-6",
      title: "Testing Event with new jersey",
      dateTime: "2025-12-19 • 01:00 - 02:00",
      location: "Location TBD",
    },
    {
      id: "ev-7",
      title: "Testing Event with augusta",
      dateTime: "2025-12-19 • 01:00 - 02:00",
      location: "Location TBD",
    },
  ];

  // Tab 3: Classes Data (Mockup Image 3)
  const classesList = [
    {
      id: "cls-1",
      title: "a class",
      dateTime: "2026-03-24 • 01:00 - 02:00",
      location: "some location",
    },
  ];

  return (
    <div className="min-h-screen bg-[#EDF2F7] flex p-3 md:p-5 select-none font-sans">
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0 px-2 md:px-5">
        {/* Top Header */}
        <Header
          title="CALENDAR"
          subtitle="Floor time scheduling, office events, and training classes"
        />

        {/* Top Bar: Tabs + Office Dropdown + Print Calendar Button */}
        <div className="bg-white rounded-3xl p-3 md:p-4 mb-6 shadow-sm border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* 3 Navigation Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto">
            {[
              { key: "floor_time", label: "FLOOR TIME" },
              { key: "office_events", label: "OFFICE EVENTS" },
              { key: "classes", label: "CLASSES" },
            ].map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as CalendarTab)}
                  className={`px-5 py-2 rounded-2xl text-xs font-black tracking-wider transition-all shrink-0 uppercase ${
                    isActive
                      ? "bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-slate-200/80"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Office Selector & Print Calendar */}
          <div className="flex items-center gap-3 self-end sm:self-auto">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-500">Office:</span>
              <div className="relative">
                <select
                  value={selectedOffice}
                  onChange={(e) => setSelectedOffice(e.target.value)}
                  className="bg-slate-50 border border-slate-200/90 rounded-xl px-3.5 py-2 text-xs font-bold text-slate-800 pr-8 appearance-none focus:outline-none"
                >
                  <option value="Augusta">Augusta</option>
                  <option value="Rockaway">Rockaway</option>
                  <option value="Stroudsburg">Stroudsburg</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <button
              onClick={() => window.print()}
              className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm transition-all active:scale-95"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Calendar</span>
            </button>
          </div>
        </div>

        {/* ========================================================
            TAB 1: FLOOR TIME (Mockup Image 1)
        ======================================================== */}
        {activeTab === "floor_time" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white rounded-[32px] p-5 md:p-7 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100">
              {/* Month Navigation */}
              <div className="flex items-center justify-between mb-6">
                <button
                  onClick={handlePrevMonth}
                  className="px-4 py-1.5 rounded-full border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 flex items-center gap-1 transition-all"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Previous</span>
                </button>

                <h3 className="text-base md:text-lg font-black text-slate-900 tracking-wide uppercase">
                  {currentMonthLabel}
                </h3>

                <button
                  onClick={handleNextMonth}
                  className="px-4 py-1.5 rounded-full border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 flex items-center gap-1 transition-all"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Calendar Grid */}
              <div className="overflow-x-auto">
                <div className="min-w-[820px] rounded-2xl overflow-hidden border border-slate-200/80">
                  {/* Weekday Headers */}
                  <div className="grid grid-cols-7 bg-slate-700 text-white text-center text-xs font-bold py-2.5">
                    <div>Sun</div>
                    <div>Mon</div>
                    <div>Tue</div>
                    <div>Wed</div>
                    <div>Thu</div>
                    <div>Fri</div>
                    <div>Sat</div>
                  </div>

                  {/* Calendar Days */}
                  <div className="grid grid-cols-7 bg-slate-200/60 gap-px">
                    {/* Leading Empty Cells */}
                    {Array.from({ length: firstDayOfWeek }).map((_, idx) => (
                      <div
                        key={`empty-start-${idx}`}
                        className="bg-slate-100/80 min-h-[120px]"
                      />
                    ))}

                    {/* Actual Days */}
                    {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(
                      (day) => (
                        <div
                          key={day}
                          className="bg-white p-2.5 min-h-[120px] flex flex-col justify-between"
                        >
                          <span className="text-xs font-black text-slate-800 mb-2 block">
                            {day}
                          </span>

                          <div className="space-y-1.5">
                            {timeSlots.map((slot) => {
                              const selected = isSlotSelected(day, slot);
                              return (
                                <div
                                  key={slot}
                                  className="flex items-center justify-between gap-1 bg-slate-50/80 border border-slate-100 rounded-lg px-2 py-1"
                                >
                                  <span className="text-[10px] font-bold text-slate-600">
                                    {slot}
                                  </span>
                                  <button
                                    onClick={() => toggleSlot(day, slot)}
                                    className={`text-[10px] font-bold px-2 py-0.5 rounded-md transition-all active:scale-95 ${
                                      selected
                                        ? "bg-emerald-600 text-white shadow-2xs"
                                        : "bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white shadow-2xs"
                                    }`}
                                  >
                                    {selected ? "Selected" : "Select"}
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )
                    )}

                    {/* Trailing Empty Cells */}
                    {Array.from({ length: trailingEmpty }).map((_, idx) => (
                      <div
                        key={`empty-end-${idx}`}
                        className="bg-slate-100/80 min-h-[120px]"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* MY SELECTED FLOOR TIMES Section */}
            <div className="bg-white rounded-[32px] p-6 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100">
              <h4 className="text-xs font-black text-slate-900 tracking-wider uppercase mb-3">
                MY SELECTED FLOOR TIMES ({selectedOffice})
              </h4>

              {officeSelections.length === 0 ? (
                <div className="bg-slate-50/70 border border-slate-100 rounded-2xl p-4 text-xs font-medium text-slate-400">
                  No floor-time selections yet for this office.
                </div>
              ) : (
                <div className="flex flex-wrap gap-2.5">
                  {officeSelections.map((sel) => (
                    <div
                      key={sel.id}
                      className="flex items-center gap-2 bg-slate-50 border border-slate-200/80 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-800"
                    >
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>
                        {sel.monthLabel.split(" ")[0]} {sel.day} • {sel.slot}
                      </span>
                      <button
                        onClick={() => toggleSlot(sel.day, sel.slot)}
                        className="text-slate-400 hover:text-rose-600 ml-1"
                        title="Remove"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ========================================================
            TAB 2: OFFICE EVENTS (Mockup Image 2)
        ======================================================== */}
        {activeTab === "office_events" && (
          <div className="bg-white rounded-[32px] p-6 md:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 animate-fadeIn">
            <h3 className="text-sm font-black text-slate-900 tracking-wider uppercase mb-5">
              OFFICE EVENTS
            </h3>

            <div className="space-y-3">
              {officeEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="bg-slate-50/60 hover:bg-slate-50 border border-slate-200/80 border-l-4 border-l-[#1E293B] rounded-2xl p-4 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <h4 className="text-xs font-black text-slate-900 mb-1">
                      {ev.title}
                    </h4>
                    <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium text-slate-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-400" />
                        {ev.dateTime}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        {ev.location}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================
            TAB 3: CLASSES (Mockup Image 3)
        ======================================================== */}
        {activeTab === "classes" && (
          <div className="bg-white rounded-[32px] p-6 md:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 animate-fadeIn">
            <h3 className="text-sm font-black text-slate-900 tracking-wider uppercase mb-5">
              CLASSES
            </h3>

            <div className="space-y-3">
              {classesList.map((cls) => (
                <div
                  key={cls.id}
                  className="bg-slate-50/60 hover:bg-slate-50 border border-slate-200/80 border-l-4 border-l-[#1E293B] rounded-2xl p-4 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <h4 className="text-xs font-black text-slate-900 mb-1">
                      {cls.title}
                    </h4>
                    <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium text-slate-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-400" />
                        {cls.dateTime}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        {cls.location}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
