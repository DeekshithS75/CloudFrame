import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
import AppLayout from "@/components/AppLayout";

export const metadata = {
  title: "CloudFrame | AI-Powered Media SaaS",
  description: "Upload, edit, and manage your media with AI-powered tools.",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className="antialiased">
          <AppLayout>{children}</AppLayout>
        </body>
      </html>
    </ClerkProvider>
  );
}
