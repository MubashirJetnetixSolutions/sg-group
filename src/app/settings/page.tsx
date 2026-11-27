"use client";

import React, { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import {
  User,
  Lock,
  Building2,
  Sun,
  Briefcase,
  UserPlus,
  FileText,
  Upload,
  Eye,
  EyeOff,
  Save,
  Plus,
  ChevronDown,
  ChevronUp,
  Pencil,
  Trash2,
  X,
  CheckCircle2,
  CheckSquare,
  ClipboardList,
} from "lucide-react";

type SettingsTab =
  | "profile"
  | "security"
  | "company"
  | "theme"
  | "office"
  | "onboarding"
  | "templates";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Tab 1: Profile State (Mockup 1)
  const [profilePhoto, setProfilePhoto] = useState(
    "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=400&q=80"
  );
  const [fullName, setFullName] = useState("Brittany Schoonover");
  const [email, setEmail] = useState("brittany.schoonover@cbrealty.com");
  const [phone, setPhone] = useState("(973) 536-8554");
  const [address, setAddress] = useState("47 Route 206, Suite 2");
  const [city, setCity] = useState("Augusta");
  const [stateVal, setStateVal] = useState("NJ");
  const [zipCode, setZipCode] = useState("07822");

  const handleProfilePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePhoto(reader.result as string);
        showToast("Profile photo selected!");
      };
      reader.readAsDataURL(file);
    }
  };

  // Tab 2: Security State (Mockup 2)
  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);

  // Tab 3: Company State (Mockup 3)
  const [companyName, setCompanyName] = useState(
    "Coldwell Banker Realty | Elevate"
  );
  const [websiteLink, setWebsiteLink] = useState("www.the-elevate-team.com");

  // Tab 5: Office State (Mockup 5)
  const [expandedState, setExpandedState] = useState<string>("NEW JERSEY");
  const [officeStates, setOfficeStates] = useState<
    { state: string; offices: string[] }[]
  >([
    { state: "NEW JERSEY", offices: ["Augusta", "Rockaway"] },
    { state: "PENNSYLVANIA", offices: ["Stroudsburg"] },
  ]);

  // Tab 6: Onboarding Sub-tabs (Mockup 6)
  const [onboardingSubTab, setOnboardingSubTab] = useState<
    "intake" | "tasks" | "orders"
  >("intake");
  const [intakeForms, setIntakeForms] = useState([
    { id: 2, title: "testing fields" },
    { id: 1, title: "New Form" },
  ]);
  const [taskTemplates, setTaskTemplates] = useState([
    { id: 1, title: "Template 1" },
  ]);
  const [orderTemplates, setOrderTemplates] = useState([
    { id: 1, title: "Order 1" },
  ]);

  // Settings Add Modals
  const [settingsModal, setSettingsModal] = useState<
    "state" | "office" | "intake" | "task_tpl" | "order_tpl" | null
  >(null);
  const [newStateName, setNewStateName] = useState("");
  const [newOfficeState, setNewOfficeState] = useState("NEW JERSEY");
  const [newOfficeName, setNewOfficeName] = useState("");
  const [newOfficeAddress, setNewOfficeAddress] = useState("");
  const [newFormTitle, setNewFormTitle] = useState("");
  const [newFormDesc, setNewFormDesc] = useState("");

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  return (
    <div className="min-h-screen bg-[#EDF2F7] flex p-3 md:p-5 select-none font-sans">
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0 px-2 md:px-5">
        {/* Top Header */}
        <Header
          title="SETTINGS"
          subtitle="Manage your account preferences and configurations"
        />

        {/* Toast Banner */}
        {toastMessage && (
          <div className="mb-4 bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2 shadow-xs animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Settings Layout: Slim Left Sidebar Menu + Wide Right Content Panel */}
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* Left Settings Menu (Mockup Images 1-8) */}
          <div className="w-full lg:w-64 shrink-0 bg-white rounded-[28px] p-3 shadow-sm border border-slate-100 space-y-1">
            {[
              { key: "profile", label: "Profile", icon: User },
              { key: "security", label: "Security", icon: Lock },
              { key: "company", label: "Company", icon: Building2 },
              { key: "theme", label: "Theme", icon: Sun },
              { key: "office", label: "Office", icon: Briefcase },
              { key: "onboarding", label: "Onboarding", icon: UserPlus },
              {
                key: "templates",
                label: "Transaction Document Templates",
                icon: FileText,
              },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => setActiveTab(item.key as SettingsTab)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-2xl text-xs font-bold text-left transition-all ${
                    isActive
                      ? "bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="leading-snug">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Main Content Panel */}
          <div className="flex-1 min-w-0 w-full bg-white rounded-[32px] p-6 md:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100">
            {/* ========================================================
                TAB 1: PROFILE INFORMATION (Mockup Image 1)
            ======================================================== */}
            {activeTab === "profile" && (
              <div className="animate-fadeIn">
                <h3 className="text-sm font-black text-slate-900 tracking-wider uppercase mb-6 pb-3 border-b border-slate-100">
                  PROFILE INFORMATION
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  {/* Profile Photo Image Uploader */}
                  <div className="md:col-span-4 bg-slate-50/70 border border-slate-200/80 rounded-2xl p-5 flex flex-col items-center text-center">
                    <span className="text-xs font-bold text-slate-700 mb-3">
                      Profile Photo
                    </span>

                    <label
                      title="Click to upload profile photo"
                      className="relative w-32 h-36 rounded-2xl overflow-hidden border border-slate-200 shadow-xs mb-3 bg-slate-900 cursor-pointer group block"
                    >
                      <img
                        src={profilePhoto}
                        alt={fullName}
                        className="w-full h-full object-cover group-hover:opacity-85 transition-opacity"
                      />
                      <span className="absolute bottom-2 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                        <Upload className="w-3.5 h-3.5" />
                      </span>
                      <input
                        type="file"
                        accept="image/png, image/jpeg, image/jpg"
                        onChange={handleProfilePhotoChange}
                        className="hidden"
                      />
                    </label>

                    <span className="text-[10px] font-medium text-slate-400">
                      JPG, PNG or JPEG (Max 2MB)
                    </span>
                  </div>

                  {/* Form Fields */}
                  <div className="md:col-span-8 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1.5">
                          Full Name
                        </label>
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200/90 rounded-xl px-3.5 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1.5">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200/90 rounded-xl px-3.5 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1.5">
                          Phone Number
                        </label>
                        <input
                          type="text"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200/90 rounded-xl px-3.5 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1.5">
                          Address
                        </label>
                        <input
                          type="text"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200/90 rounded-xl px-3.5 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1.5">
                          City
                        </label>
                        <input
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200/90 rounded-xl px-3.5 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1.5">
                          State
                        </label>
                        <input
                          type="text"
                          value={stateVal}
                          onChange={(e) => setStateVal(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200/90 rounded-xl px-3.5 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1.5">
                          Zip Code
                        </label>
                        <input
                          type="text"
                          value={zipCode}
                          onChange={(e) => setZipCode(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200/90 rounded-xl px-3.5 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                        />
                      </div>
                    </div>

                    <div className="pt-4 flex justify-end">
                      <button
                        onClick={() =>
                          showToast("Profile information updated successfully!")
                        }
                        className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-sm transition-all active:scale-95"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>Update Profile</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ========================================================
                TAB 2: SECURITY - CHANGE PASSWORD (Mockup Image 2)
            ======================================================== */}
            {activeTab === "security" && (
              <div className="animate-fadeIn">
                <h3 className="text-sm font-black text-slate-900 tracking-wider uppercase mb-6 pb-3 border-b border-slate-100">
                  CHANGE PASSWORD
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  {/* Current Password */}
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Current Password
                    </label>
                    <div className="relative">
                      <input
                        type={showCurrentPw ? "text" : "password"}
                        placeholder="Enter current password"
                        className="w-full bg-slate-50 border border-slate-200/90 rounded-xl px-3.5 py-2.5 pr-9 text-xs text-slate-800 focus:outline-none focus:border-slate-400"
                      />
                      <button
                        type="button"
                        onClick={() => setShowCurrentPw((v) => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                      >
                        {showCurrentPw ? (
                          <EyeOff className="w-3.5 h-3.5" />
                        ) : (
                          <Eye className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* New Password */}
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      New Password
                    </label>
                    <div className="relative">
                      <input
                        type={showNewPw ? "text" : "password"}
                        placeholder="Enter new password"
                        className="w-full bg-slate-50 border border-slate-200/90 rounded-xl px-3.5 py-2.5 pr-9 text-xs text-slate-800 focus:outline-none focus:border-slate-400"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPw((v) => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                      >
                        {showNewPw ? (
                          <EyeOff className="w-3.5 h-3.5" />
                        ) : (
                          <Eye className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Confirm New Password */}
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Confirm New Password
                    </label>
                    <div className="relative">
                      <input
                        type={showConfirmPw ? "text" : "password"}
                        placeholder="Confirm new password"
                        className="w-full bg-slate-50 border border-slate-200/90 rounded-xl px-3.5 py-2.5 pr-9 text-xs text-slate-800 focus:outline-none focus:border-slate-400"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPw((v) => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                      >
                        {showConfirmPw ? (
                          <EyeOff className="w-3.5 h-3.5" />
                        ) : (
                          <Eye className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={() => showToast("Password updated successfully!")}
                    className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-sm transition-all active:scale-95"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Change Password</span>
                  </button>
                </div>
              </div>
            )}

            {/* ========================================================
                TAB 3: COMPANY INFORMATION (Mockup Image 3)
            ======================================================== */}
            {activeTab === "company" && (
              <div className="animate-fadeIn">
                <h3 className="text-sm font-black text-slate-900 tracking-wider uppercase mb-6 pb-3 border-b border-slate-100">
                  COMPANY INFORMATION
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Company Name
                    </label>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-xl px-3.5 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Website Link
                    </label>
                    <input
                      type="text"
                      value={websiteLink}
                      onChange={(e) => setWebsiteLink(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-xl px-3.5 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-slate-400"
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={() => showToast("Company settings saved!")}
                    className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-sm transition-all active:scale-95"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Update Settings</span>
                  </button>
                </div>
              </div>
            )}

            {/* ========================================================
                TAB 4: THEME CUSTOMIZATION (Mockup Image 4)
            ======================================================== */}
            {activeTab === "theme" && (
              <div className="animate-fadeIn">
                <h3 className="text-sm font-black text-slate-900 tracking-wider uppercase mb-6 pb-3 border-b border-slate-100">
                  THEME CUSTOMIZATION
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
                  {/* Card 1: System Logo */}
                  <div className="border border-slate-200/80 rounded-2xl p-4 bg-slate-50/50 flex flex-col items-center">
                    <span className="text-xs font-bold text-slate-800 mb-3">
                      System Logo
                    </span>
                    <div className="relative w-full h-24 rounded-xl bg-slate-950 text-white flex items-center justify-center overflow-hidden mb-2.5 p-3">
                      <span className="absolute top-1.5 left-2 text-[9px] text-slate-400 font-mono truncate max-w-[140px]">
                        system_logo_1755088251.png • 25 KB
                      </span>
                      <button className="absolute bottom-2 left-2 w-5 h-5 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center text-white">
                        <X className="w-3 h-3" />
                      </button>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="font-black text-base tracking-tight">
                          CB★
                        </span>
                        <span className="text-sm font-light tracking-widest">
                          ELEVATE
                        </span>
                      </div>
                    </div>
                    <span className="text-[10px] text-slate-400 font-medium">
                      Recommended: 200x200px
                    </span>
                  </div>

                  {/* Card 2: Sidebar Background */}
                  <div className="border border-slate-200/80 rounded-2xl p-4 bg-slate-50/50 flex flex-col items-center">
                    <span className="text-xs font-bold text-slate-800 mb-3">
                      Sidebar Background
                    </span>
                    <div className="relative w-full h-24 rounded-xl bg-slate-900 text-white flex items-center justify-center overflow-hidden mb-2.5">
                      <img
                        src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80"
                        alt="Sidebar bg"
                        className="w-20 h-full object-cover opacity-80"
                      />
                      <span className="absolute top-1.5 left-2 text-[9px] text-slate-300 font-mono truncate max-w-[140px]">
                        sidebar_image_1755088936.png • 332 KB
                      </span>
                      <button className="absolute bottom-2 left-2 w-5 h-5 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center text-white">
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="text-[10px] text-slate-400 font-medium">
                      For sidebar background
                    </span>
                  </div>

                  {/* Card 3: Header Image */}
                  <div className="border border-slate-200/80 rounded-2xl p-4 bg-slate-50/50 flex flex-col items-center">
                    <span className="text-xs font-bold text-slate-800 mb-3">
                      Header Image
                    </span>
                    <div className="relative w-full h-24 rounded-xl bg-slate-950 text-white flex items-center justify-center overflow-hidden mb-2.5 p-3">
                      <span className="absolute top-1.5 left-2 text-[9px] text-slate-400 font-mono truncate max-w-[140px]">
                        header_image_1774145964.png • 36 KB
                      </span>
                      <button className="absolute bottom-2 left-2 w-5 h-5 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center text-white">
                        <X className="w-3 h-3" />
                      </button>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="font-black text-base tracking-tight">
                          CB★
                        </span>
                        <span className="text-sm font-light tracking-widest">
                          ELEVATE
                        </span>
                      </div>
                    </div>
                    <span className="text-[10px] text-slate-400 font-medium">
                      Upload header background
                    </span>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={() => showToast("Theme customization saved!")}
                    className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-sm transition-all active:scale-95"
                  >
                    <Sun className="w-3.5 h-3.5" />
                    <span>Update Theme</span>
                  </button>
                </div>
              </div>
            )}

            {/* ========================================================
                TAB 5: OFFICE MANAGEMENT (Mockup Image 5)
            ======================================================== */}
            {activeTab === "office" && (
              <div className="animate-fadeIn">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-3 border-b border-slate-100">
                  <h3 className="text-sm font-black text-slate-900 tracking-wider uppercase">
                    OFFICE MANAGEMENT
                  </h3>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSettingsModal("state")}
                      className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm transition-all active:scale-95"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add State</span>
                    </button>
                    <button
                      onClick={() => setSettingsModal("office")}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm transition-all active:scale-95"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Office</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  {officeStates.map((st) => {
                    const isOpen = expandedState === st.state;
                    return (
                      <div
                        key={st.state}
                        className="border border-slate-200/80 rounded-2xl overflow-hidden"
                      >
                        <div
                          onClick={() =>
                            setExpandedState((prev) =>
                              prev === st.state ? "" : st.state
                            )
                          }
                          className={`px-5 py-3.5 flex items-center justify-between cursor-pointer transition-all ${
                            isOpen
                              ? "bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white"
                              : "bg-slate-50 text-slate-900 hover:bg-slate-100"
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="text-xs font-black tracking-wider uppercase">
                              {st.state}
                            </span>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                                isOpen
                                  ? "bg-white text-slate-900"
                                  : "bg-slate-200/80 text-slate-700"
                              }`}
                            >
                              {st.offices.length} OFFICE(S)
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            {isOpen ? (
                              <ChevronUp className="w-4 h-4" />
                            ) : (
                              <ChevronDown className="w-4 h-4" />
                            )}
                          </div>
                        </div>

                        {isOpen && (
                          <div className="divide-y divide-slate-100 bg-white">
                            {st.offices.length === 0 ? (
                              <div className="px-5 py-4 text-xs text-slate-400">
                                No offices added yet.
                              </div>
                            ) : (
                              st.offices.map((office) => (
                                <div
                                  key={office}
                                  className="px-5 py-3.5 flex items-center justify-between hover:bg-slate-50/70"
                                >
                                  <span className="text-xs font-bold text-slate-800">
                                    {office}
                                  </span>
                                  <div className="flex items-center gap-2.5">
                                    <span className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white text-[10px] font-bold px-3 py-1 rounded-full">
                                      Office
                                    </span>
                                    <button
                                      className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center text-amber-500 hover:bg-amber-50"
                                      title="Edit Office"
                                    >
                                      <Pencil className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>
                              ))
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ========================================================
                TAB 6: ONBOARDING CONFIGURATION (Mockup Image 6)
            ======================================================== */}
            {activeTab === "onboarding" && (
              <div className="animate-fadeIn">
                <h3 className="text-sm font-black text-slate-900 tracking-wider uppercase mb-5 pb-3 border-b border-slate-100">
                  ONBOARDING CONFIGURATION
                </h3>

                {/* Sub-tabs */}
                <div className="inline-flex items-center gap-1.5 bg-slate-50 border border-slate-200/80 p-1.5 rounded-2xl mb-6">
                  {[
                    { key: "intake", label: "Intake", icon: FileText },
                    { key: "tasks", label: "Tasks", icon: CheckSquare },
                    { key: "orders", label: "Orders", icon: ClipboardList },
                  ].map((sub) => {
                    const Icon = sub.icon;
                    const isActive = onboardingSubTab === sub.key;
                    return (
                      <button
                        key={sub.key}
                        onClick={() =>
                          setOnboardingSubTab(
                            sub.key as "intake" | "tasks" | "orders"
                          )
                        }
                        className={`flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                          isActive
                            ? "bg-white text-slate-900 shadow-xs border border-slate-200/80"
                            : "text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{sub.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Sub-tab 1: INTAKE FORMS */}
                {onboardingSubTab === "intake" && (
                  <div className="animate-fadeIn">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                        INTAKE FORMS
                      </h4>
                      <button
                        onClick={() => setSettingsModal("intake")}
                        className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm transition-all active:scale-95"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Intake Form</span>
                      </button>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase text-[10px]">
                            <th className="py-3 pl-2 w-16">ID</th>
                            <th className="py-3">Title</th>
                            <th className="py-3 pr-2 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {intakeForms.map((item) => (
                            <tr key={item.id} className="hover:bg-slate-50/70">
                              <td className="py-3.5 pl-2 font-bold text-slate-600">
                                {item.id}
                              </td>
                              <td className="py-3.5 font-bold text-slate-800">
                                {item.title}
                              </td>
                              <td className="py-3.5 pr-2 text-right">
                                <div className="inline-flex items-center gap-1.5">
                                  <button className="w-8 h-8 rounded-xl border border-slate-200/90 bg-white flex items-center justify-center text-slate-400 hover:text-slate-800 hover:bg-slate-50">
                                    <Pencil className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    onClick={() =>
                                      setIntakeForms((prev) =>
                                        prev.filter((f) => f.id !== item.id)
                                      )
                                    }
                                    className="w-8 h-8 rounded-xl border border-slate-200/90 bg-white flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50"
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
                )}

                {/* Sub-tab 2: TASK TEMPLATES (Mockup Image 1) */}
                {onboardingSubTab === "tasks" && (
                  <div className="animate-fadeIn">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                        TASK TEMPLATES
                      </h4>
                      <button
                        onClick={() => setSettingsModal("task_tpl")}
                        className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm transition-all active:scale-95"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Create Template</span>
                      </button>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase text-[10px]">
                            <th className="py-3 pl-2 w-16">ID</th>
                            <th className="py-3">Title</th>
                            <th className="py-3 pr-2 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {taskTemplates.map((item) => (
                            <tr key={item.id} className="hover:bg-slate-50/70">
                              <td className="py-3.5 pl-2 font-bold text-slate-600">
                                {item.id}
                              </td>
                              <td className="py-3.5 font-bold text-slate-800">
                                {item.title}
                              </td>
                              <td className="py-3.5 pr-2 text-right">
                                <div className="inline-flex items-center gap-1.5">
                                  <button className="w-8 h-8 rounded-xl border border-slate-200/90 bg-white flex items-center justify-center text-slate-400 hover:text-slate-800 hover:bg-slate-50">
                                    <Pencil className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    onClick={() =>
                                      setTaskTemplates((prev) =>
                                        prev.filter((t) => t.id !== item.id)
                                      )
                                    }
                                    className="w-8 h-8 rounded-xl border border-slate-200/90 bg-white flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50"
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
                )}

                {/* Sub-tab 3: ORDER TEMPLATES (Mockup Image 2) */}
                {onboardingSubTab === "orders" && (
                  <div className="animate-fadeIn">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                        ORDER TEMPLATES
                      </h4>
                      <button
                        onClick={() => setSettingsModal("order_tpl")}
                        className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm transition-all active:scale-95"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Create Template</span>
                      </button>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase text-[10px]">
                            <th className="py-3 pl-2 w-16">ID</th>
                            <th className="py-3">Title</th>
                            <th className="py-3 pr-2 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {orderTemplates.map((item) => (
                            <tr key={item.id} className="hover:bg-slate-50/70">
                              <td className="py-3.5 pl-2 font-bold text-slate-600">
                                {item.id}
                              </td>
                              <td className="py-3.5 font-bold text-slate-800">
                                {item.title}
                              </td>
                              <td className="py-3.5 pr-2 text-right">
                                <div className="inline-flex items-center gap-1.5">
                                  <button className="w-8 h-8 rounded-xl border border-slate-200/90 bg-white flex items-center justify-center text-slate-400 hover:text-slate-800 hover:bg-slate-50">
                                    <Pencil className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    onClick={() =>
                                      setOrderTemplates((prev) =>
                                        prev.filter((o) => o.id !== item.id)
                                      )
                                    }
                                    className="w-8 h-8 rounded-xl border border-slate-200/90 bg-white flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50"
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
                )}
              </div>
            )}

            {/* ========================================================
                TAB 7: TRANSACTION DOCUMENT TEMPLATES (Mockup Images 7 & 8)
            ======================================================== */}
            {activeTab === "templates" && (
              <div className="animate-fadeIn space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-slate-100">
                  <div>
                    <h3 className="text-sm font-black text-slate-900 tracking-wider uppercase">
                      TRANSACTION DOCUMENT TEMPLATES
                    </h3>
                    <p className="text-xs text-slate-400 font-medium mt-0.5">
                      Manage folders and required document placeholders per submission type.
                    </p>
                  </div>

                  <button
                    onClick={() => showToast("Templates reset to default!")}
                    className="bg-[#EF4444] hover:bg-[#DC2626] text-white text-xs font-bold px-4 py-2 rounded-xl shadow-xs transition-all active:scale-95 self-start sm:self-auto"
                  >
                    Reset to Default
                  </button>
                </div>

                {/* Template Type 1: Sale — Buyer */}
                <div className="border border-slate-200/80 rounded-2xl p-5 space-y-5 bg-slate-50/30">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">
                      Template Type
                    </span>
                    <h4 className="text-xs font-black text-slate-900">
                      Sale — Buyer
                    </h4>
                    <span className="text-[10px] font-mono text-slate-400">
                      sale_buyer
                    </span>
                  </div>

                  {/* Folder 1: SALE DOCUMENTS */}
                  <div className="border border-dashed border-slate-300 rounded-2xl p-4 bg-white space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex-1">
                        <label className="text-[10px] font-bold text-slate-500 block mb-1">
                          Folder Label
                        </label>
                        <input
                          type="text"
                          defaultValue="SALE DOCUMENTS"
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-bold text-slate-800"
                        />
                        <span className="text-[10px] text-slate-400 font-mono block mt-1">
                          Key: sale_documents (auto-generated)
                        </span>
                      </div>
                      <button className="px-4 py-1.5 rounded-full border border-rose-300 text-rose-500 text-xs font-bold hover:bg-rose-50">
                        Remove
                      </button>
                    </div>

                    <div className="space-y-2 pl-2">
                      {[
                        {
                          label: "AGREEMENT OF SALE",
                          key: "agreement_of_sale",
                        },
                        {
                          label: "STATEMENT OF DISCLOSURES",
                          key: "statement_of_disclosures",
                        },
                        { label: "MLS PRINTOUT", key: "mls_printout" },
                      ].map((doc) => (
                        <div
                          key={doc.key}
                          className="flex items-center gap-2.5"
                        >
                          <input
                            type="text"
                            defaultValue={doc.label}
                            className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-1.5 text-xs font-medium text-slate-800"
                          />
                          <span className="text-[10px] font-mono text-slate-400 hidden sm:inline">
                            Key: {doc.key} (auto)
                          </span>
                          <button className="w-7 h-7 rounded-full border border-rose-300 text-rose-500 flex items-center justify-center hover:bg-rose-50 shrink-0">
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>

                    <button className="px-3.5 py-1 rounded-full border border-rose-300 text-rose-500 text-[11px] font-bold hover:bg-rose-50">
                      Add Document
                    </button>
                  </div>

                  {/* Folder 2: FINANCIAL DOCUMENTS */}
                  <div className="border border-dashed border-slate-300 rounded-2xl p-4 bg-white space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex-1">
                        <label className="text-[10px] font-bold text-slate-500 block mb-1">
                          Folder Label
                        </label>
                        <input
                          type="text"
                          defaultValue="FINANCIAL DOCUMENTS"
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-bold text-slate-800"
                        />
                        <span className="text-[10px] text-slate-400 font-mono block mt-1">
                          Key: financial_documents (auto-generated)
                        </span>
                      </div>
                      <button className="px-4 py-1.5 rounded-full border border-rose-300 text-rose-500 text-xs font-bold hover:bg-rose-50">
                        Remove
                      </button>
                    </div>

                    <div className="flex items-center gap-2.5 pl-2">
                      <input
                        type="text"
                        defaultValue="PRE-APPROVAL/PROOF OF FUNDS"
                        className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-1.5 text-xs font-medium text-slate-800"
                      />
                      <span className="text-[10px] font-mono text-slate-400 hidden sm:inline">
                        Key: pre_approval_proof_of_funds (auto)
                      </span>
                      <button className="w-7 h-7 rounded-full border border-rose-300 text-rose-500 flex items-center justify-center hover:bg-rose-50 shrink-0">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button className="px-3.5 py-1 rounded-full border border-rose-300 text-rose-500 text-[11px] font-bold hover:bg-rose-50">
                      Add Document
                    </button>
                  </div>

                  {/* Folder 3: COMMISSION DOCUMENTS */}
                  <div className="border border-dashed border-slate-300 rounded-2xl p-4 bg-white flex items-center justify-between gap-3">
                    <div className="flex-1">
                      <label className="text-[10px] font-bold text-slate-500 block mb-1">
                        Folder Label
                      </label>
                      <input
                        type="text"
                        defaultValue="COMMISSION DOCUMENTS"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-bold text-slate-800"
                      />
                    </div>
                    <button className="px-4 py-1.5 rounded-full border border-rose-300 text-rose-500 text-xs font-bold hover:bg-rose-50">
                      Remove
                    </button>
                  </div>
                </div>

                {/* Template Type 2: Lease — Tenant (Mockup Image 8) */}
                <div className="border border-slate-200/80 rounded-2xl p-5 space-y-5 bg-slate-50/30">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">
                      Template Type
                    </span>
                    <h4 className="text-xs font-black text-slate-900">
                      Lease — Tenant
                    </h4>
                    <span className="text-[10px] font-mono text-slate-400">
                      lease_tenant
                    </span>
                  </div>

                  {[
                    {
                      label: "LEASE EXECUTED DOCUMENTS",
                      key: "lease_executed_documents",
                    },
                    {
                      label: "FINANCIAL DOCUMENTS",
                      key: "financial_documents",
                    },
                    {
                      label: "COMMISSION DOCUMENTS",
                      key: "commission_documents",
                    },
                  ].map((folder) => (
                    <div
                      key={folder.key}
                      className="border border-dashed border-slate-300 rounded-2xl p-4 bg-white space-y-3"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex-1">
                          <label className="text-[10px] font-bold text-slate-500 block mb-1">
                            Folder Label
                          </label>
                          <input
                            type="text"
                            defaultValue={folder.label}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-bold text-slate-800"
                          />
                          <span className="text-[10px] text-slate-400 font-mono block mt-1">
                            Key: {folder.key} (auto-generated)
                          </span>
                        </div>
                        <button className="px-4 py-1.5 rounded-full border border-rose-300 text-rose-500 text-xs font-bold hover:bg-rose-50">
                          Remove
                        </button>
                      </div>
                      <button className="px-3.5 py-1 rounded-full border border-rose-300 text-rose-500 text-[11px] font-bold hover:bg-rose-50">
                        Add Document
                      </button>
                    </div>
                  ))}

                  <button className="px-4 py-1.5 rounded-full border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-100">
                    Add Folder
                  </button>
                </div>

                {/* Save Templates Button */}
                <div>
                  <button
                    onClick={() =>
                      showToast("Document templates saved successfully!")
                    }
                    className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] hover:opacity-95 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-sm transition-all active:scale-95"
                  >
                    Save Templates
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ========================================================
            SETTINGS ADD MODALS (Office & Onboarding)
        ======================================================== */}
        {settingsModal && (
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
            <div className="bg-white rounded-[32px] p-6 md:p-8 max-w-md w-full shadow-2xl border border-slate-100">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
                <h3 className="text-base font-black text-slate-900 tracking-wide uppercase">
                  {settingsModal === "state" && "ADD STATE"}
                  {settingsModal === "office" && "ADD OFFICE"}
                  {settingsModal === "intake" && "ADD INTAKE FORM"}
                  {settingsModal === "task_tpl" && "CREATE TASK TEMPLATE"}
                  {settingsModal === "order_tpl" && "CREATE ORDER TEMPLATE"}
                </h3>
                <button
                  type="button"
                  onClick={() => setSettingsModal(null)}
                  className="text-slate-400 hover:text-slate-900 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {settingsModal === "state" && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (newStateName.trim()) {
                      const upper = newStateName.trim().toUpperCase();
                      setOfficeStates((prev) => [
                        ...prev,
                        { state: upper, offices: [] },
                      ]);
                      setExpandedState(upper);
                      showToast(`State "${upper}" added!`);
                    }
                    setNewStateName("");
                    setSettingsModal(null);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      State Name
                    </label>
                    <input
                      type="text"
                      value={newStateName}
                      onChange={(e) => setNewStateName(e.target.value)}
                      placeholder="e.g., NEW YORK"
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                      required
                    />
                  </div>
                  <div className="pt-4 flex items-center justify-end gap-2.5 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setSettingsModal(null)}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-5 py-2.5 rounded-2xl"
                    >
                      Close
                    </button>
                    <button
                      type="submit"
                      className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white text-xs font-bold px-5 py-2.5 rounded-2xl shadow-sm"
                    >
                      Save State
                    </button>
                  </div>
                </form>
              )}

              {settingsModal === "office" && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (newOfficeName.trim()) {
                      setOfficeStates((prev) =>
                        prev.map((st) =>
                          st.state === newOfficeState
                            ? {
                                ...st,
                                offices: [...st.offices, newOfficeName.trim()],
                              }
                            : st
                        )
                      );
                      setExpandedState(newOfficeState);
                      showToast(`Office "${newOfficeName.trim()}" added!`);
                    }
                    setNewOfficeName("");
                    setNewOfficeAddress("");
                    setSettingsModal(null);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Select State
                    </label>
                    <select
                      value={newOfficeState}
                      onChange={(e) => setNewOfficeState(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800"
                    >
                      {officeStates.map((st) => (
                        <option key={st.state} value={st.state}>
                          {st.state}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Office Name
                    </label>
                    <input
                      type="text"
                      value={newOfficeName}
                      onChange={(e) => setNewOfficeName(e.target.value)}
                      placeholder="e.g., Bernardsville"
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Office Address
                    </label>
                    <input
                      type="text"
                      value={newOfficeAddress}
                      onChange={(e) => setNewOfficeAddress(e.target.value)}
                      placeholder="Street, City, Zip"
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                    />
                  </div>
                  <div className="pt-4 flex items-center justify-end gap-2.5 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setSettingsModal(null)}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-5 py-2.5 rounded-2xl"
                    >
                      Close
                    </button>
                    <button
                      type="submit"
                      className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white text-xs font-bold px-5 py-2.5 rounded-2xl shadow-sm"
                    >
                      Save Office
                    </button>
                  </div>
                </form>
              )}

              {(settingsModal === "intake" ||
                settingsModal === "task_tpl" ||
                settingsModal === "order_tpl") && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (newFormTitle.trim()) {
                      if (settingsModal === "intake") {
                        setIntakeForms((prev) => [
                          { id: prev.length + 1, title: newFormTitle.trim() },
                          ...prev,
                        ]);
                      } else if (settingsModal === "task_tpl") {
                        setTaskTemplates((prev) => [
                          ...prev,
                          { id: prev.length + 1, title: newFormTitle.trim() },
                        ]);
                      } else {
                        setOrderTemplates((prev) => [
                          ...prev,
                          { id: prev.length + 1, title: newFormTitle.trim() },
                        ]);
                      }
                      showToast(`"${newFormTitle.trim()}" created!`);
                    }
                    setNewFormTitle("");
                    setNewFormDesc("");
                    setSettingsModal(null);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Title
                    </label>
                    <input
                      type="text"
                      value={newFormTitle}
                      onChange={(e) => setNewFormTitle(e.target.value)}
                      placeholder="Enter title..."
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-800"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Details / Instructions
                    </label>
                    <textarea
                      rows={3}
                      value={newFormDesc}
                      onChange={(e) => setNewFormDesc(e.target.value)}
                      placeholder="Enter fields or template details..."
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-3 text-xs font-medium text-slate-800"
                    />
                  </div>
                  <div className="pt-4 flex items-center justify-end gap-2.5 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setSettingsModal(null)}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-5 py-2.5 rounded-2xl"
                    >
                      Close
                    </button>
                    <button
                      type="submit"
                      className="bg-gradient-to-t from-[#1E293B] to-[#4E678D] text-white text-xs font-bold px-5 py-2.5 rounded-2xl shadow-sm"
                    >
                      Save
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
