"use client";

import { motion } from "framer-motion";
import { Activity, Heart, Moon, Flame, Clock, ChevronRight } from "lucide-react";

export default function Dashboard() {
  const stats = [
    { title: "Heart Rate", value: "72", unit: "bpm", icon: <Heart size={24} className="text-red-400" />, color: "border-red-500/30 bg-red-500/5" },
    { title: "Sleep Quality", value: "85", unit: "%", icon: <Moon size={24} className="text-indigo-400" />, color: "border-indigo-500/30 bg-indigo-500/5" },
    { title: "Calories Burned", value: "2,450", unit: "kcal", icon: <Flame size={24} className="text-orange-400" />, color: "border-orange-500/30 bg-orange-500/5" },
    { title: "Overall Health", value: "92", unit: "/100", icon: <Activity size={24} className="text-neonGreen" />, color: "border-neonGreen/30 bg-neonGreen/5" },
  ];

  return (
    <div className="min-h-screen pt-24 px-6 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
        <h1 className="text-4xl font-bold text-white mb-2">Health <span className="text-neonBlue">Overview</span></h1>
        <p className="text-gray-400">Welcome back! Here is your real-time neural body analysis.</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className={`p-6 rounded-3xl border ${stat.color} backdrop-blur-md`}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-black/50 rounded-2xl">{stat.icon}</div>
            </div>
            <h3 className="text-gray-400 text-sm font-medium">{stat.title}</h3>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-3xl font-bold text-white">{stat.value}</span>
              <span className="text-sm text-gray-500">{stat.unit}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Past AI Scans (Takes up 2 columns) */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="lg:col-span-2 bg-surface border border-white/10 rounded-3xl p-8">
          <h2 className="text-xl font-bold text-white mb-6">Recent AI Scans</h2>
          <div className="space-y-4">
            {[
              { date: "Today, 10:30 AM", symptom: "Mild Headache & Fatigue", result: "Viral Stress", risk: "Low", color: "text-neonGreen", bg: "bg-neonGreen/10" },
              { date: "Mar 25, 2026", symptom: "Chest tightness during workout", result: "Muscle Strain", risk: "Medium", color: "text-orange-400", bg: "bg-orange-400/10" }
            ].map((scan, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-black/40 border border-white/5 rounded-2xl hover:bg-white/5 transition-all cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl ${scan.bg} ${scan.color}`}><Clock size={20} /></div>
                  <div>
                    <p className="text-white font-medium">{scan.symptom}</p>
                    <p className="text-xs text-gray-400">{scan.date} • AI Prediction: <span className="text-gray-300">{scan.result}</span></p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`text-xs px-3 py-1 rounded-full border border-white/10 ${scan.color}`}>{scan.risk} Risk</span>
                  <ChevronRight size={18} className="text-gray-500" />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* AI Health Recommendations */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }} className="bg-surface border border-white/10 rounded-3xl p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-neonBlue/10 blur-[50px] rounded-full"></div>
          <h2 className="text-xl font-bold text-white mb-6">AI Action Plan</h2>
          <ul className="space-y-6">
            <li className="flex gap-4">
              <div className="w-2 h-2 mt-2 rounded-full bg-neonBlue shadow-[0_0_10px_#0ea5e9]"></div>
              <div>
                <p className="text-white font-medium">Hydration Alert</p>
                <p className="text-sm text-gray-400 mt-1">Your recent scan indicates mild dehydration. Drink 2L water today.</p>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="w-2 h-2 mt-2 rounded-full bg-neonGreen shadow-[0_0_10px_#10b981]"></div>
              <div>
                <p className="text-white font-medium">Sleep Schedule</p>
                <p className="text-sm text-gray-400 mt-1">Try to sleep by 11:00 PM to improve your recovery rate by 14%.</p>
              </div>
            </li>
          </ul>
          <button className="w-full mt-8 py-3 rounded-xl bg-neonBlue/10 border border-neonBlue/30 text-neonBlue font-semibold hover:bg-neonBlue/20 transition-all">
            Generate Full Report
          </button>
        </motion.div>
      </div>
    </div>
  );
}