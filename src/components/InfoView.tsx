import React from 'react';
import { Cloud, CloudRain, Newspaper, AlertCircle, ExternalLink, RefreshCcw } from 'lucide-react';

export function InfoView() {
  return (
    <div className="space-y-12 relative z-10">
      <header>
        <h1 className="text-5xl font-black text-white mb-2 italic uppercase tracking-tighter">Global Telemetry</h1>
        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Real-time status, atmospheric data, and network headlines.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Weather Card */}
        <div className="bg-gradient-to-br from-indigo-500/20 to-blue-600/20 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden backdrop-blur-3xl border border-white/10">
          <div className="absolute -top-10 -right-10 opacity-10">
            <Cloud size={240} />
          </div>
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-12">
              <div>
                <h3 className="text-xl font-black italic uppercase tracking-tight mb-1">Taipei_Node</h3>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest font-mono">Cycle: Saturday, APR 25</p>
              </div>
              <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md border border-white/10 shadow-xl">
                <CloudRain className="text-indigo-400" size={32} />
              </div>
            </div>
            <div className="flex items-end gap-6 mb-10">
              <h2 className="text-8xl font-black tracking-tighter italic">24°C</h2>
              <div className="mb-4">
                <p className="text-lg font-black text-indigo-400 italic uppercase">Atmosphere: Rainy</p>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Visibility: Nominal</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-6 border-t border-white/5 pt-8">
              {[
                { label: "Humidity", val: "82%" },
                { label: "AQI Index", val: "34" },
                { label: "UV_Pulse", val: "Low" }
              ].map((m, i) => (
                <div key={i}>
                  <p className="text-[10px] uppercase font-black text-slate-500 tracking-[0.2em] mb-1">{m.label}</p>
                  <p className="font-black text-lg tracking-tight">{m.val}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Status Alerts */}
        <div className="glass-card p-10 border-white/5 shadow-2xl flex flex-col justify-between">
          <div>
            <h3 className="text-2xl font-black italic uppercase mb-8 flex items-center gap-3 tracking-tight">
              <AlertCircle className="text-amber-500" size={28} />
              Civilian Status
            </h3>
            <div className="space-y-4">
              <div className="bg-white/5 p-5 rounded-[2rem] border border-white/5 flex justify-between items-center group transition-all hover:bg-white/10">
                <div>
                  <p className="text-[10px] uppercase font-black text-slate-600 mb-1 tracking-widest">Region: North</p>
                  <p className="font-black text-xl text-emerald-400 italic">SYSTEM_ACTIVE</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.8)]" />
                </div>
              </div>
              <div className="bg-white/5 p-5 rounded-[2rem] border border-white/5 flex justify-between items-center opacity-40 grayscale group transition-all">
                <div>
                  <p className="text-[10px] uppercase font-black text-slate-600 mb-1 tracking-widest">Region: Central</p>
                  <p className="font-black text-xl text-slate-400 italic">SYSTEM_STANDBY</p>
                </div>
                <div className="w-12 h-12 rounded-full border border-white/5" />
              </div>
            </div>
          </div>
          <p className="text-[9px] text-slate-700 uppercase font-black tracking-[0.4em] text-center mt-10">Neural sync verified via global_rss_stream</p>
        </div>
      </div>

      {/* News Feed */}
      <section className="space-y-8">
        <div className="flex items-center justify-between">
          <h3 className="text-3xl font-black uppercase italic italic flex items-center gap-4 tracking-tighter">
            <Newspaper className="text-indigo-500" size={32} />
            Data Stream
          </h3>
          <button className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-indigo-400 bg-white/5 border border-indigo-500/20 px-6 py-2.5 rounded-xl transition-all hover:bg-indigo-500/10 active:scale-95">
            <RefreshCcw size={16} />
            Resync
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
          {[
            { tag: "Neural", title: "PopQuest Core Engine reaches Sentience Threshold", time: "2H CYCLE" },
            { tag: "Economy", title: "New Encryption Keys released for Gold Tier Members", time: "5H CYCLE" },
            { tag: "Protocol", title: "Global Stability Index hits record 99.8% today", time: "8H CYCLE" }
          ].map((news, i) => (
            <div key={i} className="glass-card p-8 border-white/5 group cursor-pointer hover:bg-white/[0.08] hover:border-white/20 transition-all duration-300">
              <span className="text-[9px] font-black uppercase bg-indigo-500/20 border border-indigo-500/20 px-2 py-1 rounded text-indigo-400 mb-4 block w-fit tracking-widest">{news.tag}</span>
              <h4 className="font-black text-lg text-slate-200 leading-snug group-hover:text-white transition-colors mb-6 italic tracking-tight">{news.title}</h4>
              <div className="flex justify-between items-center text-[10px] font-black text-slate-500 uppercase tracking-widest">
                <span className="italic font-mono">{news.time}</span>
                <ExternalLink size={14} className="group-hover:text-indigo-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
