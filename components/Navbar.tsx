// components/Navbar.tsx
"use client";

import { motion } from "framer-motion";
import { Activity, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/50 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="p-2 bg-neonBlue/10 rounded-lg group-hover:bg-neonBlue/20 transition-all">
            <Activity className="text-neonBlue" size={24} />
          </div>
          <span className="text-xl font-bold tracking-wider text-white">
            Health<span className="text-neonBlue">AI</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {["AI Scan", "Dashboard", "Telemedicine", "Emergency"].map((item) => (
            <Link 
              key={item} 
              href={`/${item.toLowerCase().replace(" ", "-")}`}
              className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
            >
              {item}
            </Link>
          ))}
        </div>

        {/* Action Button */}
        <div className="hidden md:flex">
          <button className="px-5 py-2.5 rounded-full bg-surface border border-white/10 text-white text-sm font-semibold hover:border-neonBlue/50 hover:shadow-[0_0_15px_rgba(14,165,233,0.3)] transition-all">
            Connect Wallet / Login
          </button>
        </div>

        {/* Mobile Menu Toggle (Hum aage isko functional banayenge) */}
        <button 
          className="md:hidden text-gray-400 hover:text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>
    </nav>
  );
}