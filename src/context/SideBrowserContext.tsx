"use client";

import React, { createContext, useContext, useState } from "react";

export interface ApplicationItem {
  id: string;
  name: string;
  url: string;
  category: string;
  accentColor: string;
  description: string;
}

export const APPLICATIONS_LIST: ApplicationItem[] = [
  {
    id: "chatgpt",
    name: "CHATGPT",
    url: "https://chatgpt.com",
    category: "AI Workspace",
    accentColor: "#10A37F",
    description: "OpenAI ChatGPT Workspace for Real Estate Drafting, Scripting & Research",
  },
  {
    id: "canva",
    name: "CANVA",
    url: "https://www.canva.com",
    category: "Marketing & Design",
    accentColor: "#7D2AE8",
    description: "Property brochures, social media carousels, and luxury flyers",
  },
  {
    id: "outlook",
    name: "OUTLOOK",
    url: "https://outlook.office.com",
    category: "Email & Calendar",
    accentColor: "#0078D4",
    description: "Corporate email communications, showings invitations, and client threads",
  },
  {
    id: "dotloop",
    name: "DOTLOOP",
    url: "https://www.dotloop.com",
    category: "Transactions & E-Sign",
    accentColor: "#00A3E0",
    description: "Real estate transaction management, contracts, and electronic signatures",
  },
  {
    id: "lofty",
    name: "LOFTY",
    url: "https://lofty.com",
    category: "CRM & Pipeline",
    accentColor: "#0072CE",
    description: "AI-driven real estate CRM, automated lead nurturing, and seller follow-ups",
  },
  {
    id: "teams",
    name: "TEAMS",
    url: "https://teams.microsoft.com",
    category: "Video & Team Chat",
    accentColor: "#5059C9",
    description: "Internal team communication channels and regional division video meetings",
  },
];

interface SideBrowserContextType {
  isOpen: boolean;
  activeApp: ApplicationItem | null;
  isMaximized: boolean;
  openApp: (app: ApplicationItem) => void;
  closeBrowser: () => void;
  toggleMaximize: () => void;
}

const SideBrowserContext = createContext<SideBrowserContextType | undefined>(undefined);

export function SideBrowserProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeApp, setActiveApp] = useState<ApplicationItem | null>(null);
  const [isMaximized, setIsMaximized] = useState(false);

  const openApp = (app: ApplicationItem) => {
    setActiveApp(app);
    setIsOpen(true);
  };

  const closeBrowser = () => {
    setIsOpen(false);
  };

  const toggleMaximize = () => {
    setIsMaximized((prev) => !prev);
  };

  return (
    <SideBrowserContext.Provider
      value={{
        isOpen,
        activeApp,
        isMaximized,
        openApp,
        closeBrowser,
        toggleMaximize,
      }}
    >
      {children}
    </SideBrowserContext.Provider>
  );
}

export function useSideBrowser() {
  const context = useContext(SideBrowserContext);
  if (!context) {
    throw new Error("useSideBrowser must be used within a SideBrowserProvider");
  }
  return context;
}
