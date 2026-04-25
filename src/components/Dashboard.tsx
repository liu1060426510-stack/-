import React from 'react';
import { WelcomeCard } from './WelcomeCard';
import { StatCard } from './StatCard';
import { cn } from '../lib/utils';
import { 
  BarChart3, 
  Users, 
  Wallet, 
  Zap, 
  Activity, 
  ArrowUpRight,
  Sparkles
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', active: 4000, new: 2400 },
  { name: 'Tue', active: 3000, new: 1398 },
  { name: 'Wed', active: 2000, new: 9800 },
  { name: 'Thu', active: 2780, new: 3908 },
  { name: 'Fri', active: 1890, new: 4800 },
  { name: 'Sat', active: 2390, new: 3800 },
  { name: 'Sun', active: 3490, new: 4300 },
];

export function Dashboard() {
  const user = { name: "Alex Chen", points: 12450, vipLevel: "Gold" };

  return (
    <div className="space-y-8 relative z-10">
      <WelcomeCard user={user} />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Neural Points" 
          value="12,450" 
          icon={Wallet} 
          trend="+12%" 
          trendUp={true} 
          colorClass="bg-indigo-600"
        />
        <StatCard 
          label="Active Nodes" 
          value="1.2k" 
          icon={Users} 
          trend="+5.4%" 
          trendUp={true} 
          colorClass="bg-emerald-600"
        />
        <StatCard 
          label="System Load" 
          value="42%" 
          icon={Activity} 
          trend="-8.1%" 
          trendUp={true} 
          colorClass="bg-slate-700"
        />
        <StatCard 
          label="VIP Power" 
          value="2.5x" 
          icon={Zap} 
          colorClass="bg-amber-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Activity Chart */}
        <div className="lg:col-span-2 glass-card p-8 border border-white/5">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-xl font-black italic flex items-center gap-3 uppercase tracking-tight">
                <BarChart3 className="text-indigo-400" size={24} />
                Network Throughput
              </h3>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Data sync verified in real-time</p>
            </div>
            <select className="bg-white/5 border border-white/10 text-white rounded-xl px-4 py-2 text-xs font-bold outline-none focus:ring-1 focus:ring-indigo-500 backdrop-blur-md">
              <option>7D VIEW</option>
              <option>30D VIEW</option>
            </select>
          </div>
          
          <div className="h-80 w-full font-mono">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#64748b', fontSize: 10, fontWeight: 700}} 
                />
                <YAxis hide />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.03)'}}
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.9)', 
                    borderRadius: '16px', 
                    border: '1px solid rgba(255,255,255,0.1)', 
                    boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.5)',
                    backdropFilter: 'blur(10px)'
                  }}
                  itemStyle={{color: '#fff', fontSize: '12px'}}
                />
                <Bar dataKey="active" fill="#6366f1" radius={[6, 6, 0, 0]} barSize={24} />
                <Bar dataKey="new" fill="rgba(255,255,255,0.1)" radius={[6, 6, 0, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Dynamic Announcements & Task Management */}
        <div className="space-y-8">
           {/* Task Management */}
           <div className="glass-card p-8 border-white/5">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-black italic flex items-center gap-3 uppercase tracking-tight">
                  <Activity className="text-indigo-400" size={24} />
                  Mission Log
                </h3>
              </div>
              <div className="space-y-4">
                {[
                  { id: 1, label: "Complete Balloon Pop Lv.5", status: "completed" },
                  { id: 2, label: "Redeem Weekly AI Gift", status: "pending" },
                  { id: 3, label: "Update Terminal Security", status: "pending" },
                  { id: 4, label: "Syndicate Neural Sync", status: "pending" },
                ].map((task) => (
                  <div key={task.id} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5 group hover:bg-white/10 transition-all cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "w-5 h-5 rounded-md border flex items-center justify-center transition-all",
                        task.status === "completed" ? "bg-indigo-500 border-indigo-400 text-white" : "border-slate-700 bg-black/20"
                      )}>
                        {task.status === "completed" && <ArrowUpRight size={12} className="rotate-45" />}
                      </div>
                      <span className={cn(
                        "text-xs font-bold transition-all",
                        task.status === "completed" ? "text-slate-500 line-through" : "text-slate-200"
                      )}>
                        {task.label}
                      </span>
                    </div>
                    <span className={cn(
                      "text-[8px] font-black uppercase px-2 py-0.5 rounded",
                      task.status === "completed" ? "bg-slate-800 text-slate-500" : "bg-indigo-500/20 text-indigo-400"
                    )}>
                      {task.status}
                    </span>
                  </div>
                ))}
              </div>
              <button className="w-full mt-6 bg-white/5 border border-white/10 text-slate-400 rounded-xl py-2.5 text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">
                Add New Objective
              </button>
           </div>

           {/* Pulse Feed */}
           <div className="glass-card p-8 border-white/5">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-black italic flex items-center gap-3 uppercase tracking-tight">
                  <Sparkles className="text-amber-400" size={24} />
                  PopPulse
                </h3>
              </div>
              <div className="space-y-8">
                {[
                  { tag: "Core", tagColor: "bg-indigo-500/20 text-indigo-400 border-indigo-500/20", time: "1H AGO", text: "Vector core upgrade successful. Challenge latency decreased by 14%." },
                  { tag: "Env", tagColor: "bg-emerald-500/20 text-emerald-400 border-emerald-500/20", time: "4H AGO", text: "Atmospheric anomalies detected in Taipei. High Luck Protocol: ON." },
                  { tag: "Rank", tagColor: "bg-amber-500/20 text-amber-400 border-amber-500/20", time: "YESTERDAY", text: "Pro rank expansion initialized. Top 5% now eligible for elite airdrops." }
                ].map((item, idx) => (
                  <div key={idx} className="group cursor-pointer">
                    <div className="flex justify-between items-center mb-3">
                      <span className={`text-[8px] font-black uppercase px-2 py-1 rounded-md border ${item.tagColor}`}>{item.tag}</span>
                      <span className="text-[10px] font-bold text-slate-600 font-mono italic">{item.time}</span>
                    </div>
                    <h4 className="font-bold text-slate-300 leading-snug group-hover:text-white transition-colors text-sm">{item.text}</h4>
                  </div>
                ))}
              </div>
              
              <button className="w-full mt-10 flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-white transition-all group">
                Access Archives
                <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
        </div>
      </div>
    </div>
  );
}
