"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Window from "./Window";
import Icon from "./Icon";
import Taskbar from "./Taskbar";

export interface AppType {
  id: string;
  title: string;
  icon: "Terminal" | "Code" | "Folder" | "Ghost";
  content: React.ReactNode;
}

const APPS: AppType[] = [
  {
    id: "about",
    title: "About Me (System Profile)",
    icon: "Ghost",
    content: (
      <div className="space-y-4">
        <h2 className="text-2xl font-mono text-primary mb-6">&gt; USER: ANSHU_KUMAR</h2>
        <p className="text-lg leading-relaxed">Backend-focused developer building scalable web applications using Java, Node.js, and the MERN stack. Strong foundations in DSA and system design fundamentals.</p>
        <p className="text-lg leading-relaxed text-on-surface-variant">Currently building real-world projects and preparing for high-impact software engineering internships. Long-term goal: work on high-performance systems and AI infrastructure.</p>
        <div className="grid grid-cols-2 gap-4 mt-8 font-mono text-sm">
          <div className="p-4 border border-outline-variant/30 bg-surface-container">
            <span className="text-secondary-container text-[10px] block mb-1 opacity-70">LOCATION</span> Odisha, India
          </div>
          <div className="p-4 border border-outline-variant/30 bg-surface-container">
            <span className="text-secondary-container text-[10px] block mb-1 opacity-70">LEARNING_MODULES</span> Rust, DSA in Java
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "projects",
    title: "Projects (Subsystems)",
    icon: "Folder",
    content: (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6">
        {[
          { name: "HackHub", lang: "TypeScript", desc: "Currently hacking on this project." },
          { name: "file-organiser", lang: "C", desc: "A low-level system utility written in C for organizing files." },
          { name: "careerPilot", lang: "JavaScript", desc: "A web application for career guidance." },
          { name: "AnnSeva", lang: "JavaScript", desc: "Food distribution mapping system." },
        ].map((proj) => (
          <a key={proj.name} href={`https://github.com/anshucodes404/${proj.name}`} target="_blank" rel="noopener noreferrer" className="block p-6 border border-outline-variant/30 bg-surface-container hover:border-primary/50 transition-colors group cursor-pointer">
            <h3 className="font-mono text-lg text-primary group-hover:neon-text-primary">{proj.name}</h3>
            <div className="mt-4 flex gap-2 font-mono text-xs">
              <span className="px-2 py-1 bg-surface-container-high text-secondary-container">{proj.lang}</span>
            </div>
            <p className="mt-4 text-sm text-on-surface-variant">{proj.desc}</p>
          </a>
        ))}
      </div>
    ),
  },
  {
    id: "blogs",
    title: "Blogs (System Logs)",
    icon: "Code",
    content: (
      <div className="space-y-2">
        {["Setting up a Rust Environment", "Mastering DSA in Java", "MERN Stack Architecture Patterns"].map((title, i) => (
          <div key={i} className="flex flex-col p-4 border border-outline-variant/30 bg-surface-container hover:bg-surface-container-high transition-colors cursor-pointer">
            <span className="font-mono text-xs text-secondary-container mb-1">LOG_{100 + i}.txt</span>
            <span className="font-sans text-base text-on-surface">{title}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "contact",
    title: "Contact (Comms Relay)",
    icon: "Terminal",
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-mono text-primary mb-6">&gt; INITIATE_CONNECTION</h2>
        <div className="flex flex-col gap-4 font-mono">
          <a href="mailto:anshukr95086@gmail.com" className="p-4 border border-outline-variant/30 hover:border-primary/50 bg-surface-container flex items-center justify-between group">
            <span className="text-on-surface group-hover:text-primary transition-colors">EMAIL</span>
            <span className="text-on-surface-variant">anshukr95086@gmail.com</span>
          </a>
          <a href="https://github.com/anshucodes404" target="_blank" rel="noopener noreferrer" className="p-4 border border-outline-variant/30 hover:border-primary/50 bg-surface-container flex items-center justify-between group">
            <span className="text-on-surface group-hover:text-primary transition-colors">GITHUB</span>
            <span className="text-on-surface-variant">github.com/anshucodes404</span>
          </a>
          <div className="p-4 border border-outline-variant/30 bg-surface-container-lowest flex items-center justify-between opacity-50">
            <span className="text-on-surface">LINKEDIN</span>
            <span className="text-error animate-pulse text-xs">AWAITING_CONFIG</span>
          </div>
          <div className="p-4 border border-outline-variant/30 bg-surface-container-lowest flex items-center justify-between opacity-50">
            <span className="text-on-surface">INSTAGRAM</span>
            <span className="text-error animate-pulse text-xs">AWAITING_CONFIG</span>
          </div>
        </div>
      </div>
    )
  }
];

interface OpenWindow extends AppType {
  isMinimized: boolean;
  zIndex: number;
}

export default function Desktop() {
  const [windows, setWindows] = useState<OpenWindow[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [maxZIndex, setMaxZIndex] = useState(10);

  const openApp = (id: string) => {
    const existing = windows.find((w) => w.id === id);
    if (existing) {
      // If it's already open, unminimize and focus it
      setWindows(windows.map(w => w.id === id ? { ...w, isMinimized: false, zIndex: maxZIndex + 1 } : w));
    } else {
      // Open new window
      const app = APPS.find((a) => a.id === id);
      if (app) {
        setWindows([...windows, { ...app, isMinimized: false, zIndex: maxZIndex + 1 }]);
      }
    }
    setActiveId(id);
    setMaxZIndex(maxZIndex + 1);
  };

  const closeWindow = (id: string) => {
    setWindows(windows.filter((w) => w.id !== id));
    if (activeId === id) setActiveId(null);
  };

  const minimizeWindow = (id: string) => {
    setWindows(windows.map((w) => (w.id === id ? { ...w, isMinimized: true } : w)));
    if (activeId === id) setActiveId(null);
  };

  const focusWindow = (id: string) => {
    setWindows(windows.map(w => w.id === id ? { ...w, zIndex: maxZIndex + 1 } : w));
    setActiveId(id);
    setMaxZIndex(maxZIndex + 1);
  };

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-auto">
      {/* Desktop Icons */}
      <div className="flex flex-col flex-wrap gap-4 p-6 content-start h-[calc(100%-48px)]">
        {APPS.map((app) => (
          <Icon key={app.id} id={app.id} label={app.title.split("(")[0].trim()} iconName={app.icon} onOpen={openApp} />
        ))}
      </div>

      {/* Windows */}
      <AnimatePresence>
        {windows.map(
          (w) =>
            !w.isMinimized && (
              <Window
                key={w.id}
                id={w.id}
                title={w.title}
                isActive={activeId === w.id}
                onClose={closeWindow}
                onMinimize={minimizeWindow}
                onFocus={focusWindow}
                zIndex={w.zIndex}
              >
                {w.content}
              </Window>
            )
        )}
      </AnimatePresence>

      {/* Taskbar */}
      <Taskbar
        windows={windows.map((w) => ({
          id: w.id,
          title: w.title,
          isActive: activeId === w.id,
          isMinimized: w.isMinimized,
        }))}
        onOpenApp={openApp}
      />
    </div>
  );
}
