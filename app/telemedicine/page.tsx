"use client";

import { motion } from "framer-motion";
import { Video, Star, Calendar, ShieldCheck, Clock } from "lucide-react";

export default function Telemedicine() {
  const doctors = [
    { name: "Dr. Sarah Jenkins", spec: "Neurologist", rating: "4.9", exp: "12 yrs", available: "Available in 10 mins" },
    { name: "Dr. Rajesh Kumar", spec: "Cardiologist", rating: "4.8", exp: "15 yrs", available: "Available Today at 4 PM" },
    { name: "Dr. Emily Chen", spec: "General Physician", rating: "5.0", exp: "8 yrs", available: "Available Now" },
  ];

  return (
    <div className="min-h-screen pt-24 px-6 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Holographic <span className="text-neonBlue">Consultations</span></h1>
        <p className="text-gray-400 max-w-2xl mx-auto">Connect with top specialists globally based on your AI diagnostic results. High-definition secure video channel ready.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {doctors.map((doc, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 }}
            className="group relative bg-surface border border-white/10 rounded-3xl p-6 hover:border-neonBlue/50 transition-all duration-300"
          >
            {/* Glowing effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-b from-neonBlue/0 to-neonBlue/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl pointer-events-none"></div>
            
            <div className="flex justify-between items-start mb-6">
              <div className="w-16 h-16 rounded-full bg-gray-800 border-2 border-neonBlue flex items-center justify-center overflow-hidden">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${doc.name}`} alt="Doctor" className="w-full h-full object-cover" />
              </div>
              <div className="flex items-center gap-1 bg-neonGreen/10 px-2 py-1 rounded-md">
                <Star size={14} className="text-neonGreen fill-neonGreen" />
                <span className="text-xs text-neonGreen font-bold">{doc.rating}</span>
              </div>
            </div>

            <h3 className="text-xl font-bold text-white">{doc.name}</h3>
            <p className="text-neonBlue text-sm mb-4">{doc.spec} • {doc.exp} exp</p>
            
            <div className="flex items-center gap-2 text-xs text-gray-400 mb-6 bg-black/50 p-2 rounded-lg">
              <Clock size={14} className="text-gray-300" /> {doc.available}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button className="flex items-center justify-center gap-2 py-2 rounded-xl bg-neonBlue text-white text-sm font-semibold hover:bg-neonBlue/80 transition-all shadow-[0_0_15px_rgba(14,165,233,0.3)]">
                <Video size={16} /> Consult Now
              </button>
              <button className="flex items-center justify-center gap-2 py-2 rounded-xl bg-transparent border border-white/20 text-white text-sm hover:bg-white/5 transition-all">
                <Calendar size={16} /> Schedule
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Trust Banner */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="mt-16 p-6 rounded-2xl bg-gradient-to-r from-surface to-black border border-white/10 flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left">
        <ShieldCheck size={32} className="text-neonGreen" />
        <div>
          <p className="text-white font-medium">End-to-End Quantum Encryption Active</p>
          <p className="text-sm text-gray-500">Your medical data and video streams are secured with military-grade protocols.</p>
        </div>
      </motion.div>
    </div>
  );
}