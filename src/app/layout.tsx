import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SC Group - Talent Acquisition & Management Dashboard",
  description: "Next.js & Tailwind CSS modern HR management platform for SC Group",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[#EDF2F7] text-slate-800 font-sans selection:bg-indigo-500 selection:text-white relative">
        {children}
      </body>
    </html>
  );
}
