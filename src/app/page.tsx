"use client";

import { useTheme } from "next-themes";
import FloatingCard from "@/components/FloatingCard";
import { FileText, Gavel, CheckSquare, Receipt, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export default function Home() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch for dark mode toggle
  useEffect(() => setMounted(true), []);

  return (
    <main className="min-h-screen flex items-center justify-center p-8 relative overflow-hidden">
      
      {/* Dark Mode Toggle Button */}
      {mounted && (
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="absolute top-6 right-6 p-3 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:scale-110 transition-transform z-50"
        >
          {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      )}

      {/* Background Decorative Blobs */}
      <div className="absolute top-10 right-20 w-96 h-32 bg-indigo-100 dark:bg-indigo-900/20 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-20 left-10 w-72 h-32 bg-blue-100 dark:bg-blue-900/20 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Column: Text Content */}
        <div className="flex flex-col gap-6 z-10">
          <h1 className="text-5xl lg:text-6xl xl:text-7xl font-semibold tracking-tight text-slate-600 dark:text-slate-300">
            A single platform to <br />
            <span className="text-slate-900 dark:text-white font-bold">manage</span> every part of <br />
            your <span className="text-indigo-600 dark:text-indigo-400 font-bold">legal work</span>
          </h1>
          <p className="text-lg lg:text-xl text-indigo-500 dark:text-indigo-300 max-w-md leading-relaxed">
            Track matters, coordinate schedules, manage clients, centralize documents, and handle communication - all in one system.
          </p>
        </div>

        {/* Right Column: Floating Elements (Desktop) */}
        <div className="relative w-full h-[600px] hidden lg:block z-10">
          
          <FloatingCard
            bgColor="bg-[#3b5ae6]" textColor="text-white"
            rotation={10} delay={0.2}
            className="top-[15%] right-[10%] z-20"
            icon={<Receipt className="w-6 h-6" />}
            label="Billing"
          />

          <FloatingCard
            bgColor="bg-[#e87c2b]" textColor="text-white"
            rotation={-12} delay={0.4}
            className="top-[45%] left-[5%] z-10"
            icon={<Gavel className="w-6 h-6" />}
            label="Matters"
          />

          {/* Variant Card: John Doe Portal */}
          <FloatingCard
            bgColor="bg-[#b3bcf5] dark:bg-[#4f5dc2]" textColor="text-slate-800"
            rotation={-4} delay={0.6}
            className="top-[55%] right-[15%] z-30 !px-4 !py-3 !rounded-2xl"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-orange-200 overflow-hidden border-2 border-white dark:border-slate-800 shrink-0 flex items-center justify-center">
                {/* Fallback avatar visual */}
                <span className="text-xl">👨🏽‍💼</span>
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-slate-900 dark:text-white">John Doe - Portal</span>
                <span className="text-xs text-slate-600 dark:text-slate-300 max-w-[160px] leading-tight mt-0.5">
                  Hey! Could you please review a document for me?
                </span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">MAT-2233 - 2 h ago</span>
              </div>
            </div>
          </FloatingCard>

          <FloatingCard
            bgColor="bg-[#2a263f] dark:bg-slate-800" textColor="text-orange-400"
            rotation={0} delay={0.8}
            className="bottom-[10%] left-[20%] z-20"
            icon={<CheckSquare className="w-6 h-6" />}
            label="Tasks"
          />

          <FloatingCard
            bgColor="bg-[#2a263f] dark:bg-slate-800" textColor="text-orange-400"
            rotation={-8} delay={1.0}
            className="bottom-[5%] right-[5%] z-10"
            icon={<FileText className="w-6 h-6" />}
            label="Documents"
          />
        </div>

        {/* Mobile View: Gracefully Stacked Elements */}
        <div className="flex flex-col gap-4 lg:hidden w-full mt-8">
          <div className="flex items-center gap-3 px-6 py-4 rounded-full bg-[#3b5ae6] text-white shadow-md w-max">
            <Receipt className="w-5 h-5" /> <span className="font-semibold">Billing</span>
          </div>
          <div className="flex items-center gap-3 px-6 py-4 rounded-full bg-[#e87c2b] text-white shadow-md w-max self-end">
            <Gavel className="w-5 h-5" /> <span className="font-semibold">Matters</span>
          </div>
          <div className="flex items-center gap-3 px-6 py-4 rounded-full bg-[#2a263f] text-orange-400 shadow-md w-max">
            <CheckSquare className="w-5 h-5" /> <span className="font-semibold">Tasks</span>
          </div>
        </div>

      </div>
    </main>
  );
}