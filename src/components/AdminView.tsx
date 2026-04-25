import React, { useState } from 'react';
import { 
  Users, 
  Package, 
  RefreshCw, 
  Brain, 
  MessageSquare, 
  Terminal, 
  Lock,
  ChevronDown,
  Activity
} from 'lucide-react';
import { analyzeWishes } from '../services/geminiService';
import { cn } from '../lib/utils';

export function AdminView() {
  const [wishes, setWishes] = useState([
    "Add more multi-player games.",
    "Make the wallet easier to browse.",
    "I want more themes for the dashboard.",
    "The daily bonus should be higher."
  ]);
  const [analysis, setAnalysis] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    const result = await analyzeWishes(wishes);
    setAnalysis(result);
    setIsAnalyzing(false);
  };

  return (
    <div className="space-y-12 pb-10 relative z-10 text-white">
      <header className="flex justify-between items-start">
        <div>
          <h1 className="text-5xl font-black text-white mb-2 italic uppercase tracking-tighter">System Overlord</h1>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">High-level interface for resource orchestration.</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 bg-indigo-600 px-6 py-2 rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl shadow-indigo-600/20">
            <Lock size={16} />
            Privileged Access
          </div>
          <div className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-6 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
            Vitals Nominal
          </div>
        </div>
      </header>

      {/* Grid for Management Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { label: "Neural Nodes", val: "2,842", icon: Users, color: "text-blue-400", bgColor: "bg-blue-400/10" },
          { label: "Active Assets", val: "156", icon: Package, color: "text-amber-400", bgColor: "bg-amber-400/10" },
          { label: "Swap Ratio", val: "0.85/U", icon: RefreshCw, color: "text-emerald-400", bgColor: "bg-emerald-400/10" },
          { label: "Cognitive Load", val: "14.2k", icon: Brain, color: "text-indigo-400", bgColor: "bg-indigo-400/10" }
        ].map((item, i) => (
          <div key={i} className="glass-card p-8 border-white/5 shadow-xl group hover:bg-white/[0.08] transition-all">
            <div className="flex justify-between mb-6">
              <div className={cn("p-3 rounded-xl border border-white/10 shadow-lg", item.bgColor)}>
                <item.icon className={item.color} size={24} />
              </div>
              <Activity className="text-slate-800" size={18} />
            </div>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 italic">Registry_{item.label}</p>
            <h3 className="text-3xl font-black italic tracking-tighter group-hover:text-white transition-colors">{item.val}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Wish Analyzer */}
        <div className="glass-card p-10 border-white/5 space-y-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-[60px] -mr-16 -mt-16"></div>
          <div className="flex items-center justify-between relative z-10">
            <h3 className="text-2xl font-black italic uppercase flex items-center gap-3 tracking-tight">
              <MessageSquare className="text-indigo-400" size={28} />
              Cognitive Feed Analysis
            </h3>
            <button 
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-indigo-600/20 hover:bg-indigo-500 transition-all disabled:opacity-50 active:scale-95"
            >
              {isAnalyzing ? "Processing..." : "Decrypt Insights"}
            </button>
          </div>
          
          <div className="space-y-3 relative z-10">
            {wishes.map((w, i) => (
              <div key={i} className="text-xs p-4 bg-white/5 rounded-2xl text-slate-300 border border-white/5 font-medium italic">
                "{w}"
              </div>
            ))}
          </div>

          <div className="bg-indigo-500/10 p-8 rounded-3xl border border-indigo-500/20 min-h-[120px] flex items-center justify-center italic text-indigo-100 font-bold text-center relative overflow-hidden backdrop-blur-md shadow-inner">
            <div className="absolute top-0 left-0 p-4 opacity-5">
              <Brain size={80} />
            </div>
            {analysis || "Awaiting cognitive decryption command..."}
          </div>
        </div>

        {/* Dev Helper Console */}
        <div className="bg-slate-950 rounded-[2.5rem] p-10 text-white space-y-8 shadow-2xl relative border border-white/10 overflow-hidden">
          {/* Scanline Effect */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] pointer-events-none opacity-20"></div>
          
          <div className="flex items-center gap-3 mb-2 relative z-10">
            <Terminal className="text-indigo-400" size={28} />
            <h3 className="text-2xl font-black font-mono tracking-tighter uppercase italic">Root_Terminal</h3>
          </div>
          
          <div className="font-mono text-sm space-y-6 relative z-10">
            <div className="text-slate-500 border-l-2 border-indigo-500/30 pl-6 py-1">
              <p className="text-emerald-500 mb-2 leading-none flex items-center gap-2">
                <span className="opacity-50">$</span> init brain_core_engine --override
              </p>
              <p className="text-xs opacity-60 italic">Pulling latest heuristic logic from system state...</p>
            </div>
            <div className="bg-black/80 p-6 rounded-3xl border border-white/5 space-y-4 shadow-inner backdrop-blur-md">
              <p className="text-indigo-400 font-black tracking-[0.3em] text-[10px] uppercase">Active Heuristics:</p>
              <ul className="text-xs space-y-3 text-slate-400">
                <li className="flex items-center gap-3">
                  <span className="w-1 h-1 bg-indigo-500 rounded-full shadow-[0_0_5px_rgba(99,102,241,1)]" />
                  Asset pre-caching optimized via Base64 encoding.
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-1 h-1 bg-indigo-500 rounded-full shadow-[0_0_5px_rgba(99,102,241,1)]" />
                  Holiday Detection: Labor Day sequence ready.
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-1 h-1 bg-indigo-500 rounded-full shadow-[0_0_5px_rgba(99,102,241,1)]" />
                  CS Overwatch active via Discord webhooks.
                </li>
              </ul>
            </div>
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-indigo-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
              <input 
                type="text" 
                placeholder="COMMAND_INPUT" 
                className="relative w-full bg-black/60 border border-white/5 rounded-2xl px-6 py-5 focus:ring-1 focus:ring-indigo-500 outline-none font-black italic tracking-widest text-xs"
              />
              <button className="absolute right-3 top-3 p-2 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-600/30 hover:bg-indigo-500 transition-all">
                <ChevronDown size={20} />
              </button>
            </div>
          </div>
          
          <div className="flex gap-4 pt-6 relative z-10">
            <div className="bg-amber-500/10 text-amber-500 px-4 py-2 rounded-xl text-[9px] font-black uppercase border border-amber-500/20 tracking-[0.2em] shadow-lg shadow-amber-500/5">
              Scanner: ACTIVE
            </div>
            <div className="bg-indigo-500/10 text-indigo-400 px-4 py-2 rounded-xl text-[9px] font-black uppercase border border-indigo-500/20 tracking-[0.2em] shadow-lg shadow-indigo-500/5">
              Eco_Link: READY
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
