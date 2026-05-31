import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SpendLens — AI Cost Control That Actually Works",
  description: "Drop-in proxy between your app and OpenAI/Anthropic. Set per-key budgets, kill agent loops automatically, and see exactly where your money goes.",
  keywords: ["AI cost control", "OpenAI budget", "Anthropic budget", "API cost management", "agent loop detection"],
  openGraph: {
    title: "SpendLens — AI Cost Control That Actually Works",
    description: "Never get surprise AI bills again. Budget caps, loop detection, real-time cost tracking.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0a0a0f]">{children}</body>
    </html>
  );
}
