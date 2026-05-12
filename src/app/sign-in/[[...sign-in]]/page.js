import { SignIn } from "@clerk/nextjs";
import { Cloud } from "lucide-react";

export default function Page() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center relative bg-bg-main px-6 py-12 overflow-hidden selection:bg-accent-primary/30">
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-accent-primary/15 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] bg-accent-secondary/15 blur-[150px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
      </div>

      <div className="w-full max-w-md animate-in fade-in zoom-in-95 duration-1000">
        <div className="flex flex-col items-center mb-8">
           <div className="w-12 h-12 bg-accent-primary rounded-xl flex items-center justify-center text-white shadow-[0_0_20px_rgba(139,92,246,0.5)] mb-4">
             <Cloud size={24} />
           </div>
           <h1 className="text-2xl font-bold tracking-tight text-white glow-text">Welcome to CloudFrame</h1>
           <p className="text-text-muted text-sm mt-2">Sign in to your creator workspace</p>
        </div>

        <div className="glass-card p-2 rounded-[32px] border-white/5 shadow-2xl">
          <SignIn appearance={{
            elements: {
              rootBox: "w-full",
              card: "bg-transparent shadow-none border-none p-4",
              formButtonPrimary: "bg-white hover:bg-zinc-200 text-black text-sm font-bold py-2.5 rounded-xl transition-all shadow-none normal-case",
              formFieldInput: "bg-white/5 border-white/10 text-white rounded-xl focus:border-accent-primary/50 focus:ring-0 transition-all",
              formFieldLabel: "text-text-muted text-[13px] font-medium mb-1.5",
              socialButtonsBlockButton: "bg-white/5 border-white/10 text-white hover:bg-white/10 transition-all rounded-xl",
              socialButtonsBlockButtonText: "text-white font-medium",
              dividerLine: "bg-white/10",
              dividerText: "text-text-muted text-[11px] uppercase tracking-widest font-bold",
              headerTitle: "text-white",
              headerSubtitle: "text-text-muted",
            }
          }} />
        </div>

        <div className="mt-8 text-center">
           <p className="text-text-muted text-[13px]">
             Don't have an account? <a href="/sign-up" className="text-white font-bold hover:text-accent-primary transition-colors">Get started</a>
           </p>
        </div>
      </div>
    </div>
  );
}
