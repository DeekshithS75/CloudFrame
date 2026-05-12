"use client";

import { AlertTriangle, X, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function DeleteConfirmation({ isOpen, onClose, onConfirm, itemName }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
      <div 
        className="w-full max-w-sm glass-card p-8 rounded-[32px] border-white/10 shadow-2xl animate-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center text-red-500 mb-6">
            <Trash2 size={32} />
          </div>
          
          <h3 className="text-xl font-bold text-white mb-2">
            Delete Asset?
          </h3>
          <p className="text-[13px] text-text-muted mb-8 leading-relaxed">
            This action will permanently remove <span className="text-white font-bold">{itemName}</span> from your cloud storage. This cannot be undone.
          </p>

          <div className="flex flex-col gap-3 w-full">
            <button 
              onClick={onConfirm}
              className="w-full py-3.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-2xl transition-all shadow-[0_0_20px_rgba(220,38,38,0.2)] active:scale-95"
            >
              Confirm Deletion
            </button>
            <button 
              onClick={onClose}
              className="w-full py-3.5 glass-panel hover:bg-white/5 text-white font-bold rounded-2xl transition-all active:scale-95"
            >
              Cancel
            </button>
          </div>
        </div>

        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-text-muted hover:text-white transition-colors"
        >
          <X size={20} />
        </button>
      </div>
    </div>
  );
}
