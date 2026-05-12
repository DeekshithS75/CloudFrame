"use client";

import { useState, useEffect } from "react";
import { CldImage } from "next-cloudinary";
import { 
  ArrowLeft, 
  Wand2, 
  Play, 
  Camera, 
  Send, 
  Users, 
  Briefcase, 
  Maximize2,
  Sparkles,
  Download,
  Share2,
  Loader2
} from "lucide-react";
import Link from "next/link";
import { use } from "react";
import { cn } from "@/lib/utils";

const presets = [
  { id: "original", label: "Original", icon: Maximize2, width: 1200, height: 800 },
  { id: "youtube", label: "YouTube Thumbnail", icon: Play, width: 1280, height: 720 },
  { id: "instagram", label: "Instagram Square", icon: Camera, width: 1080, height: 1080 },
  { id: "twitter", label: "Twitter Post", icon: Send, width: 1200, height: 675 },
  { id: "linkedin", label: "LinkedIn Banner", icon: Briefcase, width: 1584, height: 396 },
];

export default function EditorPage({ params }) {
  const { id } = use(params);
  const [activePreset, setActivePreset] = useState(presets[0]);
  const [loading, setLoading] = useState(true);
  const [media, setMedia] = useState(null);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    async function fetchMedia() {
      try {
        const response = await fetch(`/api/media/${id}`);
        const data = await response.json();
        setMedia(data);
      } catch (error) {
        console.error("Error fetching media:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchMedia();
  }, [id]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-text-muted">
        <Loader2 className="animate-spin mb-4 text-accent-primary" size={40} />
        <p className="text-sm font-medium">Initializing studio...</p>
      </div>
    );
  }

  if (!media) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-10">
        <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-red-400 mb-4">
           <Wand2 size={32} />
        </div>
        <h2 className="text-xl font-bold text-white">Asset not found</h2>
        <p className="text-text-muted mt-2">The requested media asset could not be located in your cloud library.</p>
        <Link href="/media" className="mt-6 text-accent-primary font-bold hover:underline">Return to Library</Link>
      </div>
    );
  }

  return (
    <div className="min-h-full flex flex-col space-y-8 animate-in fade-in duration-1000">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <Link 
            href="/media" 
            className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted hover:text-white transition-colors mb-4"
          >
            <ArrowLeft size={14} /> Back to Library
          </Link>
          <h1 className="text-4xl font-bold text-white tracking-tight flex items-center gap-3">
             AI Transformation Studio
          </h1>
        </div>

        <div className="flex items-center gap-3">
           <button className="p-3 glass-panel rounded-xl text-text-muted hover:text-white transition-colors">
              <Share2 size={18} />
           </button>
           <button className="flex items-center gap-2 px-6 py-2.5 bg-white text-black rounded-xl font-bold transition-all hover:bg-zinc-200 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
             <Download size={18} />
             <span className="text-sm">Export Asset</span>
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Preview Area */}
        <div className="lg:col-span-3 space-y-6">
           <div className="glass-panel rounded-[40px] p-4 lg:p-8 border-white/5 bg-white/[0.01] flex items-center justify-center min-h-[500px] relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-tr from-accent-primary/5 to-accent-secondary/5 opacity-50" />
              
              <div className="relative z-10 shadow-2xl transition-all duration-500" style={{ maxWidth: '100%', height: 'auto' }}>
                <CldImage
                  width={activePreset.width}
                  height={activePreset.height}
                  src={media.publicId}
                  sizes="100vw"
                  alt="Editor preview"
                  crop="fill"
                  gravity="auto"
                  className={cn(
                    "rounded-2xl transition-all duration-700",
                    processing ? "opacity-40 blur-lg" : "opacity-100 blur-0 shadow-[0_0_50px_rgba(0,0,0,0.5)]"
                  )}
                  onLoad={() => setProcessing(false)}
                />
              </div>

              {/* Status Indicator */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 px-4 py-2 bg-black/40 backdrop-blur-md rounded-full border border-white/10">
                 <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                 <span className="text-[10px] font-bold text-white uppercase tracking-widest">
                   AI Smart-Crop Active
                 </span>
              </div>
           </div>

           <div className="glass-panel p-6 rounded-3xl border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                 <div className="p-3 bg-accent-primary/10 rounded-2xl text-accent-primary">
                    <Sparkles size={24} />
                 </div>
                 <div>
                    <h4 className="font-bold text-white">Neural Face Detection</h4>
                    <p className="text-xs text-text-muted">CloudFrame AI is automatically centering the most important subjects.</p>
                 </div>
              </div>
           </div>
        </div>

        {/* Sidebar - Presets */}
        <div className="space-y-6">
           <div className="glass-panel p-6 rounded-[32px] border-white/5">
              <div className="flex items-center gap-3 mb-8">
                 <Wand2 className="text-accent-primary" size={20} />
                 <h2 className="text-lg font-bold">Presets</h2>
              </div>

              <div className="space-y-3">
                {presets.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => {
                      setProcessing(true);
                      setActivePreset(preset);
                    }}
                    className={cn(
                      "w-full flex items-center gap-4 px-4 py-4 rounded-2xl border transition-all duration-300 group",
                      activePreset.id === preset.id 
                        ? "bg-white/5 border-white/20 text-white shadow-lg" 
                        : "bg-transparent border-transparent text-text-muted hover:bg-white/[0.02] hover:text-white"
                    )}
                  >
                    <div className={cn(
                      "p-2 rounded-xl transition-all",
                      activePreset.id === preset.id ? "bg-accent-primary text-white" : "bg-white/5 group-hover:bg-white/10"
                    )}>
                      <preset.icon size={18} />
                    </div>
                    <div className="flex flex-col items-start">
                      <span className="text-[13px] font-bold">{preset.label}</span>
                      <span className="text-[10px] opacity-60 font-medium">
                        {preset.width} × {preset.height}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
           </div>

           <div className="glass-panel p-6 rounded-[32px] border-white/5">
              <h3 className="text-xs font-bold uppercase tracking-widest text-text-muted mb-4">Export Settings</h3>
              <div className="space-y-4">
                 <div className="flex justify-between items-center text-sm">
                    <span className="text-text-muted">Format</span>
                    <span className="font-bold text-white">WEBP (Optimized)</span>
                 </div>
                 <div className="flex justify-between items-center text-sm">
                    <span className="text-text-muted">Quality</span>
                    <span className="font-bold text-white">Ultra High</span>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
