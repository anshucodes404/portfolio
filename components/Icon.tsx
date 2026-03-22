"use client";

import { ReactNode } from "react";
import { Terminal, Code, FolderGit2, Ghost } from "lucide-react";

interface IconProps {
  id: string;
  label: string;
  iconName: "Terminal" | "Code" | "Folder" | "Ghost";
  onOpen: (id: string) => void;
}

export default function Icon({ id, label, iconName, onOpen }: IconProps) {
  const IconComponent = 
    iconName === "Terminal" ? Terminal :
    iconName === "Code" ? Code :
    iconName === "Folder" ? FolderGit2 : Ghost;

  return (
    <div
      className="flex flex-col items-center gap-2 w-24 p-2 cursor-pointer group"
      onClick={() => onOpen(id)}
    >
      <div className="w-14 h-14 flex items-center justify-center bg-surface-container/40 border border-outline-variant/30 text-primary group-hover:bg-primary/20 group-hover:border-primary/50 group-hover:neon-glow transition-all duration-200">
        <IconComponent size={28} strokeWidth={1.5} />
      </div>
      <span className="text-xs font-mono font-medium tracking-wide text-center text-on-surface-variant group-hover:text-primary-container px-1 bg-background/50 backdrop-blur-sm rounded">
        {label}
      </span>
    </div>
  );
}
