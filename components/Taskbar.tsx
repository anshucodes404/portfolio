"use client";

interface ActiveWindow {
  id: string;
  title: string;
  isMinimized: boolean;
  isActive: boolean;
}

interface TaskbarProps {
  windows: ActiveWindow[];
  onOpenApp: (id: string) => void;
}

export default function Taskbar({ windows, onOpenApp }: TaskbarProps) {
  return (
    <div className="absolute bottom-0 left-0 right-0 h-12 bg-surface-container/90 border-t border-outline-variant/20 backdrop-blur-md flex items-center px-4 z-50">
      
      {/* Start Button / System Menu */}
      <button className="h-full px-4 flex items-center gap-2 border-r border-outline-variant/20 hover:bg-primary/10 transition-colors text-primary font-mono text-sm tracking-wider font-bold">
        <span className="neon-text-primary">KINETIC_OS</span>
      </button>

      {/* Active Windows Tabs */}
      <div className="flex-1 flex items-center px-2 gap-1 overflow-x-auto">
        {windows.map((w) => (
          <button
            key={w.id}
            onClick={() => onOpenApp(w.id)}
            className={`h-10 px-4 min-w-[150px] flex items-center font-sans text-sm border transition-all ${
              w.isActive && !w.isMinimized
                ? "bg-surface-container-high border-primary/50 text-primary-container"
                : "bg-surface-container-low border-outline-variant/20 text-on-surface-variant hover:bg-surface-container"
            }`}
          >
            <span className="truncate">{w.title}</span>
          </button>
        ))}
      </div>

      {/* System Tray */}
      <div className="flex items-center gap-4 px-4 text-xs font-mono text-on-surface-variant border-l border-outline-variant/20">
        <span>MEM: 4.2GB</span>
        <span className="text-primary">{new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute:'2-digit' })}</span>
      </div>
    </div>
  );
}
