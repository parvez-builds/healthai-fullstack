import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar"; // Navbar Import kiya

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HealthAI - Future of Medicine",
  description: "AI powered health prediction and diagnosis",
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
      suppressHydrationWarning
    >
      <body 
        className="min-h-full flex flex-col bg-background" 
        suppressHydrationWarning
      >
        <Navbar /> {/* Yahan Navbar lagaya */}
        
        {/* Main content thoda neeche se start ho taaki navbar ke peeche na chhupe */}
        <div className="pt-20 flex-grow">
          {children}
        </div>
      </body>
    </html>
  );
}