"use client";

import Sidebar from "./Sidebar";
import { usePathname } from "next/navigation";

export default function AppLayout({ children }) {
  const pathname = usePathname();
  const isAuthPage = pathname.startsWith("/sign-in") || pathname.startsWith("/sign-up");
  const isLandingPage = pathname === "/";

  if (isAuthPage || isLandingPage) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen bg-bg-main selection:bg-accent-primary/30 selection:text-white">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent-primary/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-accent-secondary/5 blur-[100px] rounded-full" />
        <div className="absolute inset-0 bg-[url('https://res.cloudinary.com/dzl9m7y69/image/upload/v1715525043/noise_f7b1b0.svg')] opacity-[0.02] mix-blend-overlay" />
      </div>

      <Sidebar />
      
      <main className="flex-1 lg:ml-64 p-4 lg:p-8 pt-20 lg:pt-8 transition-all duration-500 ease-in-out">
        <div className="max-w-7xl mx-auto min-h-full">
          {children}
        </div>
      </main>
    </div>
  );
}
