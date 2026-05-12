import { currentUser } from "@clerk/nextjs/server";
import { syncUser } from "@/lib/user";
import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ImageIcon, Video, HardDrive, Zap, ArrowUpRight, Plus, Activity, Clock, Layers } from "lucide-react";
import { cn } from "@/lib/utils";

export default async function DashboardPage() {
  const user = await currentUser();
  const dbUser = await syncUser(user);

  const imageCount = await prisma.media.count({
    where: { userId: dbUser.id }
  });

  const videoCount = await prisma.video.count({
    where: { userId: dbUser.id }
  });

  // Simple estimation: assume avg 2MB per image and 20MB per video
  const estimatedUsage = (imageCount * 2 + videoCount * 20).toFixed(1);
  const usagePercentage = Math.min((parseFloat(estimatedUsage) / 500) * 100, 100); // Assume 500MB limit for free tier

  const stats = [
    { label: "Total Assets", value: imageCount + videoCount, icon: Layers, color: "text-blue-400", bg: "bg-blue-500/10" },
    { label: "Storage Used", value: `${estimatedUsage}MB`, icon: HardDrive, color: "text-purple-400", bg: "bg-purple-500/10" },
    { label: "AI Jobs", value: imageCount, icon: Zap, color: "text-amber-400", bg: "bg-amber-500/10" },
  ];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <div className="flex justify-between items-end">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent-primary mb-2 block">Creator Workspace</span>
          <h1 className="text-4xl font-bold text-white tracking-tight">
            Dashboard
          </h1>
        </div>
        <div className="flex items-center gap-4">
           <Link href="/media" className="glass-panel px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-white/5 transition-all">
             <Plus size={16} /> New Asset
           </Link>
           <UserButton appearance={{ elements: { userButtonAvatarBox: "w-10 h-10 border border-white/10" } }} />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="glass-card p-6 rounded-[24px] border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-500">
               <stat.icon size={80} />
            </div>
            <div className="flex items-center gap-4 mb-4">
              <div className={cn("p-2.5 rounded-xl", stat.bg, stat.color)}>
                <stat.icon size={20} />
              </div>
              <span className="text-[13px] font-medium text-text-muted">{stat.label}</span>
            </div>
            <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Activity & Storage Section */}
        <div className="lg:col-span-2 space-y-8">
           <div className="glass-card p-8 rounded-[32px] border-white/5">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                   <Activity className="text-accent-primary" size={20} />
                   <h2 className="text-xl font-bold">Activity Overview</h2>
                </div>
                <div className="text-[11px] font-bold text-text-muted uppercase tracking-widest">Last 30 Days</div>
              </div>
              
              <div className="flex flex-col gap-6">
                 {[
                   { label: "Media Uploads", val: imageCount, color: "bg-blue-500" },
                   { label: "Video Projects", val: videoCount, color: "bg-purple-500" },
                   { label: "Cloud Requests", val: (imageCount + videoCount) * 4, color: "bg-emerald-500" }
                 ].map((act, i) => (
                   <div key={i} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-text-muted">{act.label}</span>
                        <span className="font-bold text-white">{act.val}</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className={cn("h-full rounded-full transition-all duration-1000", act.color)} style={{ width: `${Math.min(act.val * 5, 100)}%` }} />
                      </div>
                   </div>
                 ))}
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link href="/media" className="glass-card p-6 rounded-[28px] group border-white/5 hover:bg-accent-primary/5">
                 <div className="flex justify-between items-start mb-6">
                   <div className="p-3 bg-accent-primary/10 rounded-2xl text-accent-primary group-hover:scale-110 transition-transform">
                      <ImageIcon size={24} />
                   </div>
                   <ArrowUpRight size={20} className="text-text-muted group-hover:text-white transition-colors" />
                 </div>
                 <h3 className="text-lg font-bold mb-1">Image Library</h3>
                 <p className="text-sm text-text-muted">Manage your visual assets</p>
              </Link>

              <Link href="/videos" className="glass-card p-6 rounded-[28px] group border-white/5 hover:bg-accent-secondary/5">
                 <div className="flex justify-between items-start mb-6">
                   <div className="p-3 bg-accent-secondary/10 rounded-2xl text-accent-secondary group-hover:scale-110 transition-transform">
                      <Video size={24} />
                   </div>
                   <ArrowUpRight size={20} className="text-text-muted group-hover:text-white transition-colors" />
                 </div>
                 <h3 className="text-lg font-bold mb-1">Video Studio</h3>
                 <p className="text-sm text-text-muted">High-res video management</p>
              </Link>
           </div>
        </div>

        {/* Right Sidebar - Storage & Limits */}
        <div className="space-y-8">
           <div className="glass-card p-8 rounded-[32px] border-white/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent-primary/10 blur-[40px] -z-10" />
              <div className="flex items-center gap-3 mb-6">
                 <HardDrive className="text-accent-primary" size={20} />
                 <h2 className="text-lg font-bold">Cloud Storage</h2>
              </div>
              
              <div className="flex flex-col items-center text-center py-4">
                 <div className="relative w-32 h-32 flex items-center justify-center mb-6">
                    <svg className="w-full h-full transform -rotate-90">
                       <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-white/5" />
                       <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-accent-primary" strokeDasharray="364.4" strokeDashoffset={364.4 - (364.4 * usagePercentage) / 100} />
                    </svg>
                    <div className="absolute flex flex-col items-center">
                       <span className="text-xl font-bold">{Math.round(usagePercentage)}%</span>
                       <span className="text-[10px] text-text-muted uppercase font-bold tracking-widest">Used</span>
                    </div>
                 </div>
                 <p className="text-sm text-text-muted mb-2">You have used <span className="text-white font-bold">{estimatedUsage}MB</span> of your 500MB free storage.</p>
                 <button className="text-xs font-bold text-accent-primary hover:underline">Upgrade to Pro</button>
              </div>
           </div>

           <div className="glass-panel p-6 rounded-[28px] border-white/5">
              <div className="flex items-center gap-3 mb-4">
                 <Clock className="text-text-muted" size={16} />
                 <h3 className="text-[13px] font-bold uppercase tracking-widest text-text-muted">Recent Uploads</h3>
              </div>
              <div className="space-y-4">
                 {imageCount === 0 ? (
                   <p className="text-xs text-text-muted italic">No recent activity</p>
                 ) : (
                   <div className="flex gap-2">
                      <div className="w-12 h-12 rounded-lg bg-white/5 animate-pulse" />
                      <div className="w-12 h-12 rounded-lg bg-white/5 animate-pulse" />
                      <div className="w-12 h-12 rounded-lg bg-white/5 animate-pulse" />
                   </div>
                 )}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
