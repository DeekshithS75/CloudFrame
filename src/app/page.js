import Link from "next/link";
import { Cloud, Zap, Shield, Wand2, ArrowRight, Play, Layout, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { auth } from "@clerk/nextjs/server";

export default async function Home() {
  const { userId } = await auth();

  return (
    <div className="flex flex-col min-h-screen bg-bg-main text-text-main overflow-hidden selection:bg-accent-primary/30">
      {/* Dynamic Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-accent-primary/10 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-accent-secondary/10 blur-[150px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute inset-0 bg-[url('https://res.cloudinary.com/dzl9m7y69/image/upload/v1715525043/noise_f7b1b0.svg')] opacity-[0.03] mix-blend-overlay" />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 px-6 py-4 flex justify-center">
        <div className="glass-panel px-6 py-2.5 rounded-full flex items-center justify-between w-full max-w-5xl">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-accent-primary rounded-lg flex items-center justify-center text-white shadow-[0_0_15px_rgba(139,92,246,0.5)]">
              <Cloud size={18} />
            </div>
            <span className="font-bold text-lg tracking-tight glow-text">CloudFrame</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-[13px] font-medium text-text-muted">
            <Link href="#features" className="hover:text-white transition-colors">Features</Link>
            <Link href="#" className="hover:text-white transition-colors">Pricing</Link>
            <Link href="#" className="hover:text-white transition-colors">Resources</Link>
          </div>

          <div className="flex items-center gap-4">
            {!userId ? (
              <>
                <Link href="/sign-in" className="text-[13px] font-semibold text-text-muted hover:text-white transition-colors">
                  Sign In
                </Link>
                <Link href="/sign-up" className="bg-white text-black px-4 py-2 rounded-full text-[13px] font-bold hover:bg-zinc-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                  Get Started
                </Link>
              </>
            ) : (
              <Link href="/dashboard" className="bg-white text-black px-6 py-2 rounded-full text-[13px] font-bold hover:bg-zinc-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                Dashboard
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 relative flex flex-col items-center pt-40 pb-20 px-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-[11px] font-bold uppercase tracking-[0.2em] text-accent-primary mb-8 animate-in fade-in slide-in-from-top-4 duration-1000">
          <Sparkles size={12} className="animate-pulse" />
          <span>Next Generation Media Workflow</span>
        </div>

        <h1 className="text-5xl lg:text-[84px] font-bold tracking-[-0.04em] text-center max-w-5xl leading-[1.1] mb-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
          The cloud workspace for <br />
          <span className="bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent italic">Modern Creators</span>
        </h1>
        
        <p className="text-lg text-text-muted text-center max-w-2xl mb-12 leading-relaxed animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-300">
          Upload, organize, and transform your media assets with AI-driven intelligence. A seamless studio experience directly in your browser.
        </p>

        <div className="flex flex-col sm:flex-row gap-5 mb-24 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500">
          {!userId ? (
            <Link href="/sign-up" className="inline-flex items-center justify-center gap-2 bg-accent-primary hover:bg-accent-primary/90 text-white px-8 py-4 rounded-2xl text-base font-bold transition-all shadow-[0_0_30px_rgba(139,92,246,0.3)] hover:scale-105 active:scale-95">
              Create Account <ArrowRight size={18} />
            </Link>
          ) : (
            <Link href="/dashboard" className="inline-flex items-center justify-center gap-2 bg-accent-primary hover:bg-accent-primary/90 text-white px-8 py-4 rounded-2xl text-base font-bold transition-all shadow-[0_0_30px_rgba(139,92,246,0.3)] hover:scale-105 active:scale-95">
              Go to Dashboard <ArrowRight size={18} />
            </Link>
          )}
          <Link href="#features" className="inline-flex items-center justify-center gap-2 glass-panel hover:bg-white/5 text-white px-8 py-4 rounded-2xl text-base font-bold transition-all">
            See how it works
          </Link>
        </div>

        {/* Media Preview Showcase */}
        <div className="relative w-full max-w-6xl mx-auto px-4 animate-in fade-in zoom-in-95 duration-1000 delay-700">
          <div className="aspect-video rounded-[32px] glass-panel p-2 shadow-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-accent-primary/20 to-accent-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            <img 
              src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=2000" 
              className="w-full h-full object-cover rounded-[24px] opacity-80"
              alt="CloudFrame Interface"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/20 text-white cursor-pointer hover:scale-110 transition-transform">
                <Play fill="white" size={24} />
              </div>
            </div>
          </div>
          
          {/* Floating Feature Cards */}
          <div className="absolute -top-12 -left-8 hidden lg:block animate-bounce" style={{ animationDuration: '4s' }}>
             <div className="glass-panel p-4 rounded-2xl flex items-center gap-4 shadow-2xl">
               <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center text-green-400">
                 <Zap size={20} />
               </div>
               <div className="flex flex-col">
                 <span className="text-xs font-bold">Optimized 85%</span>
                 <span className="text-[10px] text-text-muted">Auto-compression active</span>
               </div>
             </div>
          </div>

          <div className="absolute top-1/2 -right-12 hidden lg:block animate-bounce" style={{ animationDuration: '5s', animationDelay: '1s' }}>
             <div className="glass-panel p-4 rounded-2xl flex items-center gap-4 shadow-2xl">
               <div className="w-10 h-10 rounded-xl bg-accent-primary/20 flex items-center justify-center text-accent-primary">
                 <Layout size={20} />
               </div>
               <div className="flex flex-col">
                 <span className="text-xs font-bold">Smart Grid</span>
                 <span className="text-[10px] text-text-muted">Masonry layout enabled</span>
               </div>
             </div>
          </div>
        </div>

        {/* Feature Grid */}
        <section id="features" className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mt-40">
          {[
            { 
              icon: Wand2, 
              title: "AI Studio", 
              desc: "Intelligent background removal and focal-point cropping in seconds.",
              accent: "group-hover:text-pink-500"
            },
            { 
              icon: Cloud, 
              title: "Asset Cloud", 
              desc: "Enterprise-grade storage for your high-res media library.",
              accent: "group-hover:text-blue-500"
            },
            { 
              icon: Zap, 
              title: "Edge Delivery", 
              desc: "Global CDN serving your content at lightning speeds worldwide.",
              accent: "group-hover:text-amber-500"
            }
          ].map((feature, i) => (
            <div key={i} className="glass-card group p-8 rounded-[32px] text-left border-white/5 hover:bg-white/[0.03]">
              <div className={cn("w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-white mb-6 transition-colors duration-500", feature.accent)}>
                <feature.icon size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-text-muted text-[15px] leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </section>
      </main>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 flex flex-col items-center">
        <div className="flex items-center gap-2.5 mb-6">
          <div className="w-6 h-6 bg-accent-primary rounded-md flex items-center justify-center text-white">
            <Cloud size={14} />
          </div>
          <span className="font-bold text-sm tracking-tight">CloudFrame</span>
        </div>
        <p className="text-text-muted text-[13px] mb-8">
          Built for the next generation of creative digital workflows.
        </p>
        <div className="flex gap-8 text-[12px] font-medium text-text-muted">
           <Link href="#" className="hover:text-white transition-colors">Terms</Link>
           <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
           <Link href="#" className="hover:text-white transition-colors">Twitter</Link>
           <Link href="#" className="hover:text-white transition-colors">Status</Link>
        </div>
      </footer>
    </div>
  );
}
