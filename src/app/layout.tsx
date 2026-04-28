import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Prime Forge — AI-Powered Fitness Platform",
  description: "Transform your body with AI-powered workout programs, personalized nutrition, and an intelligent fitness coach. Prime Forge: Forge Your Prime.",
  keywords: ["fitness", "gym", "workout", "AI coach", "nutrition", "personal training", "Prime Forge"],
  authors: [{ name: "Prime Forge" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Prime Forge — AI-Powered Fitness Platform",
    description: "Transform your body with AI-powered workout programs and nutrition planning",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
