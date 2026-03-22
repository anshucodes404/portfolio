"use client";

import React, { ReactNode, useState } from "react";
import { motion } from "framer-motion";
import { Minus, Square, X } from "lucide-react";

export interface WindowProps {
  id: string;
  title: string;
  children: ReactNode;
  isActive: boolean;
  onClose: (id: string) => void;
  onFocus: (id: string) => void;
  onMinimize: (id: string) => void;
  zIndex: number;
}

export default function Window({
  id,
  title,
  children,
  isActive,
  onClose,
  onFocus,
  onMinimize,
  zIndex,
}: WindowProps) {
  const [isMaximized, setIsMaximized] = useState(false);

  return (
    <motion.div
      drag={!isMaximized}
      dragMomentum={false}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{
        opacity: 1,
        scale: 1,
        width: isMaximized ? "100%" : 800,
        height: isMaximized ? "calc(100% - 48px)" : 500,
        top: isMaximized ? 0 : "10%",
        left: isMaximized ? 0 : "10%",
      }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      onPointerDown={() => onFocus(id)}
      className={`absolute flex flex-col glass-window rounded-none overflow-hidden touch-none ${
        isActive ? "neon-glow ring-1 ring-primary/40" : "ring-1 ring-outline-variant/30"
      }`}
      style={{
        zIndex,
        boxShadow: isActive ? "0 0 30px rgba(168, 232, 255, 0.08)" : "none",
        minWidth: 400,
        minHeight: 300,
      }}
    >
      {/* Title Bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-surface-container/60 border-b border-outline-variant/20 cursor-move">
        <span className="text-sm font-mono tracking-widest text-on-surface uppercase">
          {title}
        </span>
        
        {/* Window Controls */}
        <div className="flex items-center gap-3 cursor-default">
          <button
            onClick={() => onMinimize(id)}
            className="text-on-surface-variant hover:text-primary transition-colors"
          >
            <Minus size={14} />
          </button>
          <button
            onClick={() => setIsMaximized(!isMaximized)}
            className="text-on-surface-variant hover:text-primary transition-colors"
          >
            <Square size={12} />
          </button>
          <button
            onClick={() => onClose(id)}
            className="text-on-surface-variant hover:text-error transition-colors"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-auto relative bg-surface-lowest/40">
        <div className="absolute inset-0 scanline pointer-events-none z-50"></div>
        <div className="p-6 h-full font-sans text-on-surface">
          {children}
        </div>
      </div>
    </motion.div>
  );
}
