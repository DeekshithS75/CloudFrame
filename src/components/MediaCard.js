"use client";

import { Edit2, Download, Trash2, Eye, MoreVertical } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function MediaCard({ item, onDelete, type = "image" }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="group relative overflow-hidden rounded-[24px] glass-card border-white/5"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Media Preview */}
      <div className="aspect-[4/5] relative overflow-hidden bg-white/5">
        {type === "image" ? (
          <img 
            src={item.url} 
            alt="Media" 
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <video 
            src={item.url} 
            className="h-full w-full object-cover"
            muted
            playsInline
            onMouseEnter={(e) => e.target.play()}
            onMouseLeave={(e) => { e.target.pause(); e.target.currentTime = 0; }}
          />
        )}

        {/* Overlay - Blurred Glassmorphism */}
        <div className={cn(
          "absolute inset-0 bg-black/20 backdrop-blur-sm flex flex-col justify-between p-4 transition-all duration-500",
          isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        )}>
          <div className="flex justify-end">
             <button className="p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all">
                <MoreVertical size={16} />
             </button>
          </div>

          <div className="flex items-center justify-center gap-3">
            {type === "image" && (
              <Link 
                href={`/editor/${item.id}`}
                className="p-3 bg-white text-black rounded-full transition-all hover:scale-110 shadow-xl"
                title="Edit AI"
              >
                <Edit2 size={18} />
              </Link>
            )}
            
            <a 
              href={item.url} 
              download 
              target="_blank"
              className="p-3 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full text-white transition-all hover:scale-110"
              title="Download"
            >
              <Download size={18} />
            </a>

            <button 
              onClick={() => onDelete(item)}
              className="p-3 bg-red-500/80 hover:bg-red-500 backdrop-blur-md rounded-full text-white transition-all hover:scale-110"
              title="Delete"
            >
              <Trash2 size={18} />
            </button>
          </div>

          <div className="flex items-center gap-2">
             <div className="px-2 py-1 bg-black/40 backdrop-blur-md rounded-lg text-[10px] font-bold text-white uppercase tracking-widest border border-white/10">
                {type}
             </div>
             <span className="text-[10px] font-medium text-white/70 truncate">
               {item.publicId.split('/').pop()}
             </span>
          </div>
        </div>
      </div>
    </div>
  );
}
