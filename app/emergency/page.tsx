"use client";

import { motion } from "framer-motion";
import { PhoneCall, MapPin, AlertTriangle, ShieldAlert, Navigation } from "lucide-react";
import { useState } from "react";

export default function Emergency() {
  const [sosActive, setSosActive] = useState(false);

  const hospitals = [
    { name: "City Care General", distance: "1.2 km", time: "5 mins away", type: "Trauma Center" },
    { name: "Apollo Advanced", distance: "3.5 km", time: "12 mins away", type: "Cardiology & ER" },
    { name: "Metro Health", distance: "5.0 km", time: "18 mins away", type: "General Hospital" },
  ];

  return (
    <div className="min-h-screen pt-24 px-6 flex flex-col items-center bg-background relative overflow-hidden">
      
      {/* Red Urgent Background Glow */}
      <div className={`absolute top-[20%] left-1/2 -translate-x-1/2 w-[500px] h-[500px] blur-[150px] rounded-full pointer-events-none transition-colors duration-1000 ${sosActive ? 'bg-red-600/40' : 'bg-red-500/10'}`}></div>

      <div className="relative z-10 w-full max-w-5xl flex flex-col items-center">
        
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-4 bg-red-500/10 border border-red-500/30 rounded-2xl mb-6">
            <ShieldAlert size={40} className="text-red-500" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Emergency <span className="text-red-500">Response</span>
          </h1>
          <p className="text-gray-400">Instant AI routing to the nearest trauma centers and emergency units.</p>
        </motion.div>

        {/* Big SOS Button */}
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }} 
          animate={{ scale: 1, opacity: 1 }} 
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <button 
            onClick={() => setSosActive(!sosActive)}
            className={`relative flex flex-col items-center justify-center w-48 h-48 rounded-full border-4 transition-all duration-300 ${sosActive ? 'border-red-500 bg-red-500/20 shadow-[0_0_80px_rgba(239,68,68,0.6)]' : 'border-red-500/50 bg-surface shadow-[0_0_30px_rgba(239,68,68,0.2)] hover:border-red-500 hover:shadow-[0_0_50px_rgba(239,68,68,0.4)]'}`}
          >
            {sosActive && (
              <span className="absolute inset-0 rounded-full border-4 border-red-500 animate-ping opacity-20"></span>
            )}
            <PhoneCall size={48} className={`mb-2 ${sosActive ? 'text-red-400 animate-pulse' : 'text-red-500'}`} />
            <span className="text-2xl font-bold text-white tracking-widest">{sosActive ? 'CALLING...' : 'S O S'}</span>
          </button>
        </motion.div>

        {/* Nearby Hospitals Grid */}
        <div className="w-full">
          <div className="flex items-center gap-3 mb-6 text-white">
            <MapPin className="text-red-500" />
            <h2 className="text-xl font-bold">Nearest Available Units</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {hospitals.map((hospital, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + (i * 0.1) }}
                className="bg-surface border border-white/10 rounded-3xl p-6 hover:border-red-500/30 transition-all relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/5 blur-[30px] rounded-full group-hover:bg-red-500/10 transition-colors"></div>
                
                <h3 className="text-lg font-bold text-white mb-1">{hospital.name}</h3>
                <p className="text-sm text-red-400 font-medium mb-4">{hospital.type}</p>
                
                <div className="flex items-center gap-2 text-gray-400 text-sm mb-6 bg-black/40 p-3 rounded-xl border border-white/5">
                  <Navigation size={16} className="text-gray-500" />
                  <span>{hospital.distance} • {hospital.time}</span>
                </div>

                <button className="w-full py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 font-semibold hover:bg-red-500 hover:text-white transition-all flex items-center justify-center gap-2">
                  <Navigation size={18} /> Route Now
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quick First Aid Tips */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="w-full mt-12 bg-red-500/5 border border-red-500/20 rounded-3xl p-6 flex items-start gap-4">
          <AlertTriangle className="text-red-500 flex-shrink-0 mt-1" />
          <div>
            <h4 className="text-white font-bold mb-2">Immediate Actions Before Help Arrives:</h4>
            <ul className="text-sm text-gray-400 space-y-1 list-disc list-inside">
              <li>Do not move the patient if you suspect a spinal injury.</li>
              <li>Apply direct pressure to any bleeding wounds with a clean cloth.</li>
              <li>If the patient is unresponsive and not breathing, begin CPR immediately.</li>
            </ul>
          </div>
        </motion.div>

      </div>
    </div>
  );
}