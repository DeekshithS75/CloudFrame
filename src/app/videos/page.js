"use client";

import { CldUploadWidget } from "next-cloudinary";
import { useEffect, useState } from "react";
import MediaCard from "@/components/MediaCard";
import DeleteConfirmation from "@/components/DeleteConfirmation";
import { Video, Plus, Loader2, Search, Clapperboard, MonitorPlay } from "lucide-react";

export default function VideosPage() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteItem, setDeleteItem] = useState(null);

  async function fetchVideos() {
    setLoading(true);
    try {
      const response = await fetch("/api/videos");
      const data = await response.json();
      setVideos(data);
    } catch (error) {
      console.error("Error fetching videos:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchVideos();
  }, []);

  async function handleUpload(result) {
    const url = result.info.secure_url;
    const publicId = result.info.public_id;

    await fetch("/api/video-upload", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        url,
        publicId,
      }),
    });

    fetchVideos();
  }

  async function confirmDelete() {
    if (!deleteItem) return;

    await fetch("/api/videos/delete", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: deleteItem.id,
        publicId: deleteItem.publicId,
      }),
    });

    setDeleteItem(null);
    fetchVideos();
  }

  return (
    <div className="space-y-10 animate-in fade-in duration-1000">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent-secondary mb-2 block">Video Workflow</span>
          <h1 className="text-4xl font-bold text-white tracking-tight flex items-center gap-3">
             Video Studio
          </h1>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64 group">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-accent-secondary transition-colors" />
            <input 
              type="text" 
              placeholder="Search projects..." 
              className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-accent-secondary/50 transition-all"
            />
          </div>
          <CldUploadWidget
            uploadPreset="cloudframe"
            options={{
              resourceType: "video",
            }}
            onSuccess={handleUpload}
          >
            {({ open }) => (
              <button
                onClick={() => open()}
                className="flex items-center gap-2 px-6 py-2.5 bg-accent-secondary hover:bg-accent-secondary/90 text-white rounded-xl font-bold transition-all active:scale-95 shadow-[0_0_20px_rgba(217,70,239,0.2)]"
              >
                <Plus size={18} />
                <span className="text-sm">New Video</span>
              </button>
            )}
          </CldUploadWidget>
        </div>
      </div>

      <div className="glass-panel p-1 rounded-3xl border-white/5 bg-white/[0.01]">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 text-text-muted">
            <Loader2 className="animate-spin mb-4 text-accent-secondary" size={40} />
            <p className="text-sm font-medium">Loading studio assets...</p>
          </div>
        ) : videos.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 px-6 text-center">
            <div className="w-20 h-20 bg-white/5 rounded-[32px] flex items-center justify-center text-text-muted mb-6">
              <Clapperboard size={32} />
            </div>
            <h3 className="text-xl font-bold text-white">No video projects</h3>
            <p className="text-text-muted text-sm mt-2 max-w-xs leading-relaxed">
              Start your cinematic journey by uploading your first video project to the studio.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
            {videos.map((video) => (
              <MediaCard 
                key={video.id} 
                item={video} 
                type="video" 
                onDelete={(item) => setDeleteItem(item)} 
              />
            ))}
          </div>
        )}
      </div>

      <div className="glass-panel p-6 rounded-3xl border-white/5 flex items-center justify-between">
         <div className="flex items-center gap-4">
            <div className="p-3 bg-white/5 rounded-2xl text-text-muted">
               <MonitorPlay size={24} />
            </div>
            <div>
               <h4 className="font-bold text-white">Video Performance</h4>
               <p className="text-xs text-text-muted">Your videos are optimized for 4K delivery by default.</p>
            </div>
         </div>
         <button className="text-sm font-bold text-accent-secondary hover:underline">Learn more</button>
      </div>

      <DeleteConfirmation 
        isOpen={!!deleteItem} 
        onClose={() => setDeleteItem(null)} 
        onConfirm={confirmDelete}
        itemName={deleteItem?.publicId?.split('/').pop() || "this video"}
      />
    </div>
  );
}
