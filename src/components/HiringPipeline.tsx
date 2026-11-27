"use client";

import React, { useState } from "react";
import { Plus, Calendar, CheckCircle2, ChevronRight, Megaphone, Target, X } from "lucide-react";

interface EventItem {
  id: string;
  title: string;
  dueDate: string;
  added?: boolean;
}

export default function HiringPipeline() {
  const [isAnnouncementModalOpen, setIsAnnouncementModalOpen] = useState(false);
  const [announcementTitle, setAnnouncementTitle] = useState("");
  const [announcementDate, setAnnouncementDate] = useState("");
  const [noAnnouncementDate, setNoAnnouncementDate] = useState(false);
  const [announcementDescription, setAnnouncementDescription] = useState("");
  const [shareWith, setShareWith] = useState("EVERYONE");
  const [latestAnnouncement, setLatestAnnouncement] = useState({
    title: "Welcome To The Team",
    line1: "Deal must be submitted 2 weeks prior to any closing.",
    line2: "New Assistant will be starting on Thursday",
  });

  const handleAddAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (announcementTitle.trim()) {
      setLatestAnnouncement({
        title: announcementTitle.trim(),
        line1:
          announcementDescription.trim() ||
          "New agency announcement posted.",
        line2: noAnnouncementDate || !announcementDate
          ? `Shared with: ${shareWith}`
          : `Date: ${announcementDate} • Shared with: ${shareWith}`,
      });
    }
    setAnnouncementTitle("");
    setAnnouncementDate("");
    setNoAnnouncementDate(false);
    setAnnouncementDescription("");
    setShareWith("EVERYONE");
    setIsAnnouncementModalOpen(false);
  };

  const [events, setEvents] = useState<EventItem[]>([
    { id: "1", title: "Augusta Branch Office Grand Opening", dueDate: "Due By: 01 May, 2023" },
    { id: "2", title: "Augusta Branch Office Grand Opening", dueDate: "Due By: 01 May, 2023" },
    { id: "3", title: "Augusta Branch Office Grand Opening", dueDate: "Due By: 01 May, 2023" },
    { id: "4", title: "Augusta Branch Office Grand Opening", dueDate: "Due By: 01 May, 2023" },
    { id: "5", title: "Augusta Branch Office Grand Opening", dueDate: "Due By: 01 May, 2023" },
  ]);

  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [eventTitle, setEventTitle] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [eventDescription, setEventDescription] = useState("");
  const [eventLocation, setEventLocation] = useState("");
  const [eventImageName, setEventImageName] = useState("");
  const [attendeesCount, setAttendeesCount] = useState("");
  const [eventShareWith, setEventShareWith] = useState("EVERYONE");

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (eventTitle.trim()) {
      setEvents((prev) => [
        {
          id: Date.now().toString(),
          title: eventTitle.trim(),
          dueDate: eventDate
            ? `Due By: ${eventDate}${startTime ? ` • ${startTime}` : ""}`
            : "Due By: Upcoming",
        },
        ...prev,
      ]);
    }
    setEventTitle("");
    setEventDate("");
    setStartTime("");
    setEndTime("");
    setEventDescription("");
    setEventLocation("");
    setEventImageName("");
    setAttendeesCount("");
    setEventShareWith("EVERYONE");
    setIsEventModalOpen(false);
  };

  const toggleEventCalender = (id: string) => {
    setEvents((prev) =>
      prev.map((e) => (e.id === id ? { ...e, added: !e.added } : e))
    );
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {/* =========================================
          CARD 1: Announcements
      ========================================= */}
      <div className="bg-white rounded-[32px] p-6 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-all duration-200">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-[16px] font-bold text-slate-900 tracking-tight">
              Annoucements
            </h3>
            <button
              onClick={() => setIsAnnouncementModalOpen(true)}
              className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white text-[11px] font-bold px-3 py-1.5 rounded-xl flex items-center gap-1 shadow-sm transition-all active:scale-95 shrink-0"
              title="Add New Announcement"
            >
              <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Add New</span>
            </button>
          </div>

          {/* Body Content */}
          <div className="relative z-10 pr-2">
            <h2 className="text-[26px] font-black text-black tracking-tight leading-[1.15] mb-4">
              {latestAnnouncement.title}
            </h2>

            <p className="text-[12px] font-medium text-slate-600 leading-relaxed mb-4">
              {latestAnnouncement.line1}
            </p>

            <p className="text-[12px] font-medium text-slate-600 leading-relaxed">
              {latestAnnouncement.line2}
            </p>
          </div>
        </div>

        {/* 3D-styled Violet Megaphone Graphic */}
        <div className="relative w-full  mt-2 flex justify-end items-end pointer-events-none select-none box">
          <Megaphone className="w-full h-full stroke-[2.5]" />
        </div>
      </div>

      {/* =========================================
          CARD 2: Upcoming Events
      ========================================= */}
      <div className="bg-white rounded-[32px] p-6 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 flex flex-col justify-between hover:shadow-md transition-all duration-200">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[16px] font-bold text-slate-900 tracking-tight">
              Upcoming Events
            </h3>
            <button
              onClick={() => setIsEventModalOpen(true)}
              className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white text-[11px] font-bold px-3 py-1.5 rounded-xl flex items-center gap-1 shadow-sm transition-all active:scale-95 shrink-0"
              title="Add New Event"
            >
              <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Add New</span>
            </button>
          </div>

          {/* Event Items List */}
          <div className="flex flex-col divide-y divide-slate-100">
            {events.map((evt) => (
              <div
                key={evt.id}
                className="py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-2 group/evt"
              >
                <div className="min-w-0 pr-1">
                  <h4 className="text-[12px] font-bold text-slate-800 leading-snug truncate group-hover/evt:text-[#7033FF] transition-colors">
                    {evt.title}
                  </h4>
                  <span className="text-[10px] text-slate-400 font-medium block mt-0.5">
                    {evt.dueDate}
                  </span>
                </div>

                <button
                  onClick={() => toggleEventCalender(evt.id)}
                  className={`text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 border transition-all duration-150 shrink-0 ${evt.added
                    ? "bg-emerald-50 text-emerald-600 border-emerald-200"
                    : "bg-white text-slate-600 border-slate-200/90 hover:bg-slate-50 hover:text-slate-900 shadow-xs"
                    }`}
                  title="Add to calendar"
                >
                  {evt.added ? (
                    <>
                      <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                      <span>Added</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3 h-3 stroke-[2.5]" />
                      <span>Add to calender</span>
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* =========================================
          CARD 3: Business Goals 2024
      ========================================= */}
      <div className="bg-white rounded-[32px] p-6 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 flex flex-col justify-between hover:shadow-md transition-all duration-200">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-[16px] font-bold text-slate-900 tracking-tight">
              Business Goals 2024
            </h3>
          </div>

          {/* Goal Boxes */}
          <div className="flex flex-col gap-3.5">
            {/* Box 1: Overall Target Volume */}
            <div className="border-2 border-[#D8B4FE] bg-[#FAF5FF]/60 rounded-2xl p-4 transition-all hover:bg-[#FAF5FF]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13px] font-bold text-slate-800">
                  Volume: $10,000,000
                </span>
                <span className="text-[11px] font-bold text-[#7C3AED]">
                  Units: 20
                </span>
              </div>
            </div>

            {/* Box 2: Completed Volume */}
            <div className="border-2 border-[#86EFAC] bg-[#F0FDF4]/60 rounded-2xl p-4 transition-all hover:bg-[#F0FDF4]">
              <span className="text-[11px] font-bold text-[#16A34A] block mb-1.5">
                Completed
              </span>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[13px] font-bold text-slate-800">
                  Volume: $7,800,000
                </span>
                <span className="text-[11px] font-bold text-[#16A34A]">
                  Units: 17
                </span>
              </div>

              {/* Progress Bar matching current system UI */}
              <div className="w-full h-1.5 bg-emerald-100/80 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#16A34A] rounded-full transition-all duration-500"
                  style={{ width: "78%" }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Quick summary footer */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-medium">
          <span>Target Progress</span>
          <span className="font-bold text-emerald-600">78% Achieved</span>
        </div>
      </div>

      {/* =========================================
          ANNOUNCEMENTS MODAL (Mockup)
      ========================================= */}
      {isAnnouncementModalOpen && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-[32px] p-6 md:p-8 max-w-xl w-full shadow-2xl border border-slate-100">
            {/* Modal Header */}
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
              <h3 className="text-base font-black text-slate-900 tracking-wide uppercase">
                ANNOUNCEMENTS
              </h3>
              <button
                type="button"
                onClick={() => setIsAnnouncementModalOpen(false)}
                className="text-slate-400 hover:text-slate-900 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddAnnouncement} className="space-y-4">
              {/* Announcement Title */}
              <div>
                <label className="text-[11px] font-black text-slate-800 uppercase tracking-wider block mb-1.5">
                  ANNOUNCEMENT TITLE
                </label>
                <input
                  type="text"
                  value={announcementTitle}
                  onChange={(e) => setAnnouncementTitle(e.target.value)}
                  placeholder="Enter announcement title..."
                  className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                  required
                />
              </div>

              {/* Announcement Date */}
              <div>
                <label className="text-[11px] font-black text-slate-800 uppercase tracking-wider block mb-1.5">
                  ANNOUNCEMENT DATE
                </label>
                <input
                  type="date"
                  value={announcementDate}
                  onChange={(e) => setAnnouncementDate(e.target.value)}
                  disabled={noAnnouncementDate}
                  className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400 disabled:opacity-50"
                />
              </div>

              {/* No Announcement Date Checkbox */}
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={noAnnouncementDate}
                  onChange={(e) => setNoAnnouncementDate(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-slate-900 focus:ring-slate-500"
                />
                <span className="text-[11px] font-black text-slate-800 uppercase tracking-wider">
                  NO ANNOUNCEMENT DATE
                </span>
              </label>

              {/* Announcement Description */}
              <div>
                <label className="text-[11px] font-black text-slate-800 uppercase tracking-wider block mb-1.5">
                  ANNOUNCEMENT DESCRIPTION
                </label>
                <textarea
                  rows={4}
                  value={announcementDescription}
                  onChange={(e) => setAnnouncementDescription(e.target.value)}
                  placeholder="Enter announcement details..."
                  className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-3 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                />
              </div>

              {/* Share With */}
              <div>
                <label className="text-[11px] font-black text-slate-800 uppercase tracking-wider block mb-1.5">
                  SHARE WITH
                </label>
                <select
                  value={shareWith}
                  onChange={(e) => setShareWith(e.target.value)}
                  className="w-48 bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 focus:outline-none focus:border-slate-400"
                >
                  <option value="EVERYONE">EVERYONE</option>
                  <option value="NEW JERSEY DIVISION">NEW JERSEY DIVISION</option>
                  <option value="PENNSYLVANIA DIVISION">PENNSYLVANIA DIVISION</option>
                  <option value="MANAGEMENT">MANAGEMENT</option>
                </select>
              </div>

              {/* Modal Footer Buttons */}
              <div className="pt-4 flex items-center justify-end gap-2.5 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAnnouncementModalOpen(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-black uppercase tracking-wider px-5 py-2.5 rounded-2xl transition-all"
                >
                  CLOSE
                </button>
                <button
                  type="submit"
                  className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-black uppercase tracking-wider px-5 py-2.5 rounded-2xl shadow-sm transition-all active:scale-95"
                >
                  ADD ANNOUNCEMENT
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================
          ADD EVENT MODAL (Mockup)
      ========================================= */}
      {isEventModalOpen && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-[32px] p-6 md:p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-100">
            {/* Modal Header */}
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
              <h3 className="text-base font-black text-slate-900 tracking-wide uppercase">
                ADD EVENT
              </h3>
              <button
                type="button"
                onClick={() => setIsEventModalOpen(false)}
                className="text-slate-400 hover:text-slate-900 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddEvent} className="space-y-4">
              {/* Event Title */}
              <div>
                <label className="text-[11px] font-black text-slate-800 uppercase tracking-wider block mb-1.5">
                  EVENT TITLE
                </label>
                <input
                  type="text"
                  value={eventTitle}
                  onChange={(e) => setEventTitle(e.target.value)}
                  placeholder="Enter event title..."
                  className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                  required
                />
              </div>

              {/* Event Date */}
              <div>
                <label className="text-[11px] font-black text-slate-800 uppercase tracking-wider block mb-1.5">
                  EVENT DATE
                </label>
                <input
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                />
              </div>

              {/* Start Time & End Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-black text-slate-800 uppercase tracking-wider block mb-1.5">
                    START TIME
                  </label>
                  <input
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-black text-slate-800 uppercase tracking-wider block mb-1.5">
                    END TIME
                  </label>
                  <input
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                  />
                </div>
              </div>

              {/* Event Description */}
              <div>
                <label className="text-[11px] font-black text-slate-800 uppercase tracking-wider block mb-1.5">
                  EVENT DESCRIPTION
                </label>
                <textarea
                  rows={3}
                  value={eventDescription}
                  onChange={(e) => setEventDescription(e.target.value)}
                  placeholder="Enter event description..."
                  className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-3 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                />
              </div>

              {/* Location */}
              <div>
                <label className="text-[11px] font-black text-slate-800 uppercase tracking-wider block mb-1.5">
                  LOCATION
                </label>
                <input
                  type="text"
                  value={eventLocation}
                  onChange={(e) => setEventLocation(e.target.value)}
                  placeholder="HEADQUARTERS, OFFICE, OR CUSTOM LOCATION"
                  className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-slate-400"
                />
              </div>

              {/* Event Image */}
              <div>
                <label className="text-[11px] font-black text-slate-800 uppercase tracking-wider block mb-1.5">
                  EVENT IMAGE
                </label>
                <div className="flex items-center bg-slate-50 border border-slate-200/90 rounded-2xl overflow-hidden">
                  <label className="bg-slate-200/80 hover:bg-slate-200 text-slate-800 text-[11px] font-black uppercase tracking-wider px-4 py-2.5 cursor-pointer transition-colors shrink-0">
                    CHOOSE FILE
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        setEventImageName(e.target.files?.[0]?.name || "")
                      }
                      className="hidden"
                    />
                  </label>
                  <span className="px-4 text-[11px] font-medium text-slate-400 truncate">
                    {eventImageName || "NO FILE CHOSEN"}
                  </span>
                </div>
              </div>

              {/* How Many People Attending */}
              <div>
                <label className="text-[11px] font-black text-slate-800 uppercase tracking-wider block mb-1.5">
                  HOW MANY PEOPLE ATTENDING? (OUTSIDE THE PLATFORM)
                </label>
                <input
                  type="number"
                  min={0}
                  value={attendeesCount}
                  onChange={(e) => setAttendeesCount(e.target.value)}
                  placeholder="0"
                  className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                />
              </div>

              {/* Share With */}
              <div>
                <label className="text-[11px] font-black text-slate-800 uppercase tracking-wider block mb-1.5">
                  SHARE WITH
                </label>
                <select
                  value={eventShareWith}
                  onChange={(e) => setEventShareWith(e.target.value)}
                  className="w-48 bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 focus:outline-none focus:border-slate-400"
                >
                  <option value="EVERYONE">EVERYONE</option>
                  <option value="NEW JERSEY DIVISION">NEW JERSEY DIVISION</option>
                  <option value="PENNSYLVANIA DIVISION">PENNSYLVANIA DIVISION</option>
                  <option value="MANAGEMENT">MANAGEMENT</option>
                </select>
              </div>

              {/* Modal Footer Buttons */}
              <div className="pt-4 flex items-center justify-end gap-2.5 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsEventModalOpen(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-black uppercase tracking-wider px-5 py-2.5 rounded-2xl transition-all"
                >
                  CLOSE
                </button>
                <button
                  type="submit"
                  className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-black uppercase tracking-wider px-5 py-2.5 rounded-2xl shadow-sm transition-all active:scale-95"
                >
                  ADD EVENT
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
