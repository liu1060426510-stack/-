import React from 'react';
import { cn } from '../lib/utils';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
  colorClass: string;
}

export function StatCard({ label, value, icon: Icon, trend, trendUp, colorClass }: StatCardProps) {
  return (
    <div className="glass-card p-6 border border-white/5 shadow-xl hover:bg-white/[0.08] transition-all duration-300 group">
      <div className="flex items-start justify-between mb-4">
        <div className={cn("p-3 rounded-2xl ring-1 ring-white/10 shadow-lg", colorClass)}>
          <Icon className="text-white" size={24} />
        </div>
        {trend && (
          <span className={cn(
            "text-[10px] font-black px-2 py-1 rounded-lg uppercase tracking-wider backdrop-blur-md border",
            trendUp ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-rose-500/10 text-rose-400 border-rose-500/20"
          )}>
            {trend}
          </span>
        )}
      </div>
      <div>
        <p className="text-[10px] uppercase font-black tracking-[0.2em] text-slate-500 mb-1 group-hover:text-slate-400 transition-colors uppercase">{label}</p>
        <h3 className="text-3xl font-black text-white tracking-tighter italic">{value}</h3>
      </div>
    </div>
  );
}
