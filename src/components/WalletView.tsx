import React from 'react';
import { Wallet, CreditCard, History, Gift, Tag, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { cn } from '../lib/utils';

export function WalletView() {
  return (
    <div className="space-y-10 relative z-10">
      <header>
        <h1 className="text-5xl font-black text-white mb-2 italic uppercase tracking-tighter">Neural Assets</h1>
        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Authorize, Exchange, and Deploy your PopTokens.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left Column: Cards & Redeem */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-gradient-to-br from-indigo-600 via-indigo-900 to-slate-950 rounded-[2.5rem] p-10 text-white relative overflow-hidden h-72 border border-white/20 shadow-2xl group transition-all duration-500 hover:shadow-indigo-500/20">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -mr-10 -mt-10"></div>
            <div className="relative z-10 flex flex-col justify-between h-full">
              <div>
                <p className="text-indigo-300 text-[10px] font-black uppercase tracking-[0.2em] mb-2 opacity-80">Total Liquidity</p>
                <h2 className="text-6xl font-black tracking-tight italic">12,450 <span className="text-xl font-medium not-italic opacity-40">PTK</span></h2>
              </div>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-[10px] text-slate-500 font-mono uppercase tracking-widest mb-1">Pop_UUID // PQ-8892-X</p>
                  <p className="text-lg font-black tracking-tight">ALEX_CHEN.OS</p>
                </div>
                <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-md border border-white/10 group-hover:bg-indigo-500 transition-colors">
                  <Wallet className="text-white" size={32} />
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-8 border-white/5 space-y-6">
            <h3 className="text-xl font-black italic uppercase flex items-center gap-3 tracking-tight">
              <Gift className="text-indigo-400" size={24} />
              Redeem Sequence
            </h3>
            <div className="space-y-4">
              <input 
                type="text" 
                placeholder="INPUT SEQUENCE" 
                className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-sm focus:ring-1 focus:ring-indigo-500 focus:bg-black/60 outline-none transition-all uppercase placeholder:normal-case font-mono tracking-widest"
              />
              <button className="w-full bg-white text-slate-950 rounded-2xl py-4 font-black uppercase tracking-widest text-xs shadow-xl shadow-white/5 hover:bg-indigo-50 transition-all active:scale-95">
                Execute Claim
              </button>
            </div>
            <p className="text-[9px] text-slate-500 text-center uppercase tracking-[0.2em] font-bold">Neural signatures expire every 24 cycles</p>
          </div>
        </div>

        {/* Right Column: History */}
        <div className="lg:col-span-2">
          <div className="glass-card border-white/5 overflow-hidden flex flex-col h-full shadow-2xl">
            <div className="p-8 border-b border-white/5 flex items-center justify-between">
              <h3 className="text-xl font-black italic uppercase flex items-center gap-3 tracking-tight">
                <History className="text-slate-500" size={24} />
                Asset Registry
              </h3>
              <div className="flex gap-2">
                <button className="text-[10px] font-black uppercase text-indigo-400 border border-indigo-400/20 px-3 py-1.5 rounded-lg hover:bg-indigo-400/10 transition-all">Export Logs</button>
              </div>
            </div>
            
            <div className="divide-y divide-white/[0.03]">
              {[
                { label: "Balloon Pop Win", date: "Today, 10:45 AM", amount: "+250", type: "game" },
                { label: "Daily Login Streak", date: "Today, 09:00 AM", amount: "+50", type: "bonus" },
                { label: "Lucky Wheel Spin", date: "Yesterday", amount: "-100", type: "spend" },
                { label: "Gift Code Redeemed", date: "Yesterday", amount: "+1,000", type: "redeem" },
                { label: "Metaland Quest #2", date: "Apr 24", amount: "+500", type: "game" },
              ].map((item, idx) => (
                <div key={idx} className="p-6 flex items-center justify-between hover:bg-white/[0.02] transition-colors cursor-pointer group">
                  <div className="flex items-center gap-5">
                    <div className={cn(
                      "w-12 h-12 rounded-2xl flex items-center justify-center border transition-all duration-300",
                      item.amount.startsWith('+') ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 group-hover:bg-emerald-500/20" : "bg-rose-500/10 text-rose-400 border-rose-500/20 group-hover:bg-rose-500/20"
                    )}>
                      {item.amount.startsWith('+') ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                    </div>
                    <div>
                      <p className="font-bold text-slate-200 tracking-tight">{item.label}</p>
                      <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mt-1 italic">{item.date}</p>
                    </div>
                  </div>
                  <span className={cn(
                    "font-black text-lg tracking-tighter italic font-mono",
                    item.amount.startsWith('+') ? "text-emerald-400" : "text-rose-400"
                  )}>
                    {item.amount}
                  </span>
                </div>
              ))}
            </div>
            
            <button className="p-6 text-center text-[10px] font-black uppercase tracking-[0.3em] text-slate-600 hover:text-indigo-400 transition-colors bg-white/[0.01] mt-auto border-t border-white/5">
              Full Registry View
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
