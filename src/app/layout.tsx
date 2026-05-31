import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SpendLens — AI Cost Control Proxy",
  description: "Stop AI bill surprises. Budget caps, loop detection, and real-time cost tracking for OpenAI, Anthropic & Bedrock.",
  keywords: "AI cost control, API budget, OpenAI proxy, Anthropic proxy, AI spending monitor, agent loop detection",
  authors: [{ name: "SpendLens" }],
  openGraph: {
    title: "SpendLens — AI Cost Control Proxy",
    description: "Stop AI bill surprises. Budget caps, loop detection, and real-time cost tracking.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SpendLens — AI Cost Control Proxy",
    description: "Stop AI bill surprises. Budget caps, loop detection, and real-time cost tracking.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#7b6cf2" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
