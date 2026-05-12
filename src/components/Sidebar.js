"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Home, 
  Image as ImageIcon, 
  Video, 
  LayoutDashboard, 
  Menu, 
  X, 
  Cloud,
  ChevronLeft,
  ChevronRight,
  Plus
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const menuItems = [
  { icon: Home, label: "Home", href: "/" },
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: ImageIcon, label: "Photos", href: "/media" },
  { icon: Video, label: "Videos", href: "/videos" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile Menu Button */}
      <button 
        className="lg:hidden fixed top-4 left-4 z-50 p-2 glass-panel rounded-xl"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar Overlay for Mobile */}
      {isMobileOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/60 z-40 backdrop-blur-md"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed top-0 left-0 h-full z-40 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] border-r border-white/5 bg-bg-main/50 backdrop-blur-xl flex flex-col",
        isCollapsed ? "w-20" : "w-64",
        isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        {/* Logo Section */}
        <div className="h-20 flex items-center px-6 gap-3">
          <div className="w-9 h-9 bg-accent-primary rounded-xl flex items-center justify-center text-white shadow-[0_0_20px_rgba(139,92,246,0.5)]">
            <Cloud size={20} />
          </div>
          {!isCollapsed && (
            <span className="font-bold text-lg tracking-tight text-white glow-text">
              CloudFrame
            </span>
          )}
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-6 space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            
            return (
              <Link 
                key={item.href} 
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-300 group relative overflow-hidden",
                  isActive 
                    ? "text-white bg-white/5" 
                    : "text-text-muted hover:text-white hover:bg-white/[0.02]"
                )}
                onClick={() => setIsMobileOpen(false)}
              >
                {isActive && (
                  <div className="absolute left-0 w-1 h-6 bg-accent-primary rounded-full blur-[2px]" />
                )}
                
                <Icon size={19} className={cn(
                  "transition-all duration-300",
                  isActive ? "text-accent-primary scale-110" : "group-hover:text-white"
                )} />
                {!isCollapsed && (
                  <span className="font-medium text-[14px]">{item.label}</span>
                )}
                
                {/* Tooltip for collapsed mode */}
                {isCollapsed && (
                  <div className="absolute left-16 px-3 py-1.5 bg-zinc-900 text-white text-[11px] font-medium rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-300 translate-x-[-10px] group-hover:translate-x-0 whitespace-nowrap z-50 border border-white/10">
                    {item.label}
                  </div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* User Info / Profile Link placeholder */}
        {!isCollapsed && (
          <div className="p-4 mx-3 mb-6 glass-panel rounded-2xl border border-white/5">
             <div className="flex items-center gap-3">
               <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-accent-primary to-accent-secondary" />
               <div className="flex flex-col">
                 <span className="text-xs font-bold text-white">Creator Pro</span>
                 <span className="text-[10px] text-text-muted">Upgrade Plan</span>
               </div>
             </div>
          </div>
        )}

        {/* Collapse Toggle */}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="hidden lg:flex h-12 items-center justify-center border-t border-white/5 text-text-muted hover:text-white transition-colors"
        >
          {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </aside>
    </>
  );
}
