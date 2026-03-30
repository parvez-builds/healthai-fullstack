"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, ShieldCheck, AlertTriangle, Activity } from "lucide-react";

export default function AIScan() {
  const [symptom, setSymptom] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!symptom) return;

    setIsScanning(true);
    setResult(null);

    try {
      // 🔥 Yahan hum backend ko request bhej rahe hain
      const response = await fetch("http://localhost:8000/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symptoms: symptom }),
      });

      if (!response.ok) throw new Error("Network error");

      const data = await response.json();
      setResult(data);

      // Dashboard ke liye result save karna
      const existingHistory = JSON.parse(localStorage.getItem('healthAI_history') || '[]');
      const newScanRecord = {
        date: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit' }),
        symptom: symptom,
        result: data.condition,
        risk: data.riskLevel,
        action: data.action
      };
      localStorage.setItem('healthAI_history', JSON.stringify([newScanRecord, ...existingHistory]));

    } catch (error) {
      console.error("Scan Error:", error);
      setResult({
        condition: "Connection Error",
        confidence: 0,
        riskLevel: "Critical",
        action: "Backend server is not running. Please check if FastAPI is ON.",
      });
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 px-6 flex flex-col items-center">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10 max-w-2xl">
        <h1 className="text-4xl font-bold text-white mb-4">Neural Diagnostic <span className="text-blue-500">Core</span></h1>
        <p className="text-gray-400">Describe what you are feeling, and our AI will map your symptoms against 10M+ medical data points.</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="w-full max-w-2xl">
        <form onSubmit={handleScan} className="relative flex items-center">
          <input type="text" value={symptom} onChange={(e) => setSymptom(e.target.value)} placeholder="E.g., leg pain, mild fever..." className="w-full bg-black/50 border border-white/10 rounded-full py-4 pl-6 pr-16 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 transition-all shadow-[0_0_15px_rgba(0,0,0,0.5)]" />
          <button type="submit" disabled={isScanning} className="absolute right-2 p-3 bg-blue-600 rounded-full text-white hover:bg-blue-500 transition-all disabled:opacity-50">
            {isScanning ? <Activity className="animate-spin" size={20} /> : <Search size={20} />}
          </button>
        </form>
      </motion.div>

      {result && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-2xl mt-10 bg-black/40 border border-white/10 rounded-3xl p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-[50px] rounded-full"></div>
          
          <div className="flex items-center gap-3 mb-6">
            <ShieldCheck className="text-green-500" size={28} />
            <h2 className="text-2xl font-bold text-white">Analysis Complete</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white/5 rounded-2xl p-5 border border-white/5">
              <p className="text-gray-400 text-sm mb-1">Predicted Condition</p>
              <p className="text-xl font-bold text-white">{result.condition}</p>
            </div>
            <div className="bg-white/5 rounded-2xl p-5 border border-white/5 flex justify-between items-center">
              <div>
                <p className="text-gray-400 text-sm mb-1">AI Confidence</p>
                <p className="text-xl font-bold text-white">{result.confidence}%</p>
              </div>
              <div className={`w-14 h-14 rounded-full flex items-center justify-center border-4 ${result.confidence > 85 ? 'border-green-500/30 text-green-500' : 'border-orange-400/30 text-orange-400'}`}>
                <Activity size={24} />
              </div>
            </div>
          </div>

          <div className={`rounded-2xl p-5 border ${result.riskLevel === 'Low' ? 'bg-green-500/10 border-green-500/20' : result.riskLevel === 'Medium' ? 'bg-orange-400/10 border-orange-400/20' : 'bg-red-500/10 border-red-500/20'}`}>
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle size={18} className={result.riskLevel === 'Low' ? 'text-green-500' : result.riskLevel === 'Medium' ? 'text-orange-400' : 'text-red-500'} />
              <p className={`font-bold ${result.riskLevel === 'Low' ? 'text-green-500' : result.riskLevel === 'Medium' ? 'text-orange-400' : 'text-red-500'}`}>
                Risk Level: {result.riskLevel}
              </p>
            </div>
            <p className="text-white/80 text-sm">{result.action}</p>
          </div>
        </motion.div>
      )}
    </div>
  );
}