"use client";

import { CldUploadWidget } from "next-cloudinary";
import { useEffect, useState } from "react";
import MediaCard from "@/components/MediaCard";
import DeleteConfirmation from "@/components/DeleteConfirmation";
import { Plus, Image as ImageIcon, Loader2, Search, Filter } from "lucide-react";

export default function MediaPage() {
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteItem, setDeleteItem] = useState(null);

  async function fetchMedia() {
    setLoading(true);
    try {
      const response = await fetch("/api/media");
      const data = await response.json();
      setMedia(data);
    } catch (error) {
      console.error("Error fetching media:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchMedia();
  }, []);

  async function handleUpload(result) {
    const url = result.info.secure_url;
    const publicId = result.info.public_id;

    await fetch("/api/upload", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        url,
        publicId,
      }),
    });

    fetchMedia();
  }

  async function confirmDelete() {
    if (!deleteItem) return;

    await fetch("/api/media/delete", {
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
    fetchMedia();
  }

  return (
    <div className="space-y-10 animate-in fade-in duration-1000">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent-primary mb-2 block">Asset Management</span>
          <h1 className="text-4xl font-bold text-white tracking-tight flex items-center gap-3">
             Photos
          </h1>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64 group">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-accent-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Search assets..." 
              className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-accent-primary/50 transition-all"
            />
          </div>
          <button className="p-2.5 glass-panel rounded-xl text-text-muted hover:text-white transition-colors">
             <Filter size={18} />
          </button>
          <CldUploadWidget uploadPreset="cloudframe" onSuccess={handleUpload}>
            {({ open }) => (
              <button
                onClick={() => open()}
                className="flex items-center gap-2 px-6 py-2.5 bg-white text-black rounded-xl font-bold transition-all hover:bg-zinc-200 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.1)]"
              >
                <Plus size={18} />
                <span className="text-sm">Upload</span>
              </button>
            )}
          </CldUploadWidget>
        </div>
      </div>

      <div className="glass-panel p-1 rounded-3xl border-white/5 bg-white/[0.01]">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 text-text-muted">
            <Loader2 className="animate-spin mb-4 text-accent-primary" size={40} />
            <p className="text-sm font-medium">Scanning cloud library...</p>
          </div>
        ) : media.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 px-6 text-center">
            <div className="w-20 h-20 bg-white/5 rounded-[32px] flex items-center justify-center text-text-muted mb-6">
              <ImageIcon size={32} />
            </div>
            <h3 className="text-xl font-bold text-white">Your library is empty</h3>
            <p className="text-text-muted text-sm mt-2 max-w-xs leading-relaxed">
              Start your collection by uploading high-resolution images to your workspace.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-3">
            {media.map((item) => (
              <MediaCard 
                key={item.id} 
                item={item} 
                type="image" 
                onDelete={(item) => setDeleteItem(item)} 
              />
            ))}
          </div>
        )}
      </div>

      <DeleteConfirmation 
        isOpen={!!deleteItem} 
        onClose={() => setDeleteItem(null)} 
        onConfirm={confirmDelete}
        itemName={deleteItem?.publicId?.split('/').pop() || "this item"}
      />
    </div>
  );
}
