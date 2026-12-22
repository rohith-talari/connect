import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "BVRIT Connect — Academic Companion & AI Study Studio",
  description:
    "Notes, PYQs, syllabus, SGPA calculator, focus timer, and AI-powered notes summarizer & target-marks study planner for BVRIT students.",
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="k0m1-landing-bg min-h-full flex flex-col text-white">
        <Suspense fallback={<div className="h-14 border-b border-white/10 bg-[#2e3842]" />}>
          <Navbar />
        </Suspense>
        <main className="flex-1 pt-14">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
