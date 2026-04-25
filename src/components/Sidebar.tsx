import React from 'react';
import { 
  BarChart3, 
  Gamepad2, 
  Wallet, 
  Info, 
  Settings, 
  LogOut,
  ChevronRight,
  Zap
} from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  { id: 'games', label: 'Games', icon: Gamepad2 },
  { id: 'wallet', label: 'Wallet', icon: Wallet },
  { id: 'info', label: 'Info Hub', icon: Info },
  { id: 'admin', label: 'Admin', icon: Settings },
];

export function Sidebar({ activeSection, setActiveSection }: SidebarProps) {
  return (
    <div className="w-64 bg-white/5 backdrop-blur-xl border-r border-white/10 flex flex-col h-screen relative z-30">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/30 ring-1 ring-white/20">
          <Zap className="text-white fill-current" size={24} />
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight">PopQuest</h1>
      </div>
      
      <nav className="flex-1 px-4 py-4 space-y-2">
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={cn(
                "w-full flex items-center justify-between p-3 rounded-xl transition-all duration-300 group",
                isActive 
                  ? "bg-white/10 text-white shadow-xl ring-1 ring-white/20" 
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              )}
            >
              <div className="flex items-center gap-3">
                <item.icon size={20} className={cn(isActive && "text-indigo-400")} />
                <span className="font-semibold text-sm">{item.label}</span>
              </div>
              {isActive && <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.8)]" />}
            </button>
          );
        })}
      </nav>

      <div className="p-4 mt-auto border-t border-white/10">
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-4 mb-4 border border-white/5 shadow-inner">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Tier Progress</span>
            <span className="text-[10px] bg-indigo-600/80 text-white px-2 py-0.5 rounded-full font-bold">GOLD</span>
          </div>
          <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-500 w-3/4 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)] transition-all duration-1000" />
          </div>
          <p className="text-[9px] mt-2 text-slate-500 text-center uppercase tracking-tight">250 pts to Platinum rank</p>
        </div>

        <button className="flex items-center gap-3 p-3 w-full text-slate-500 hover:text-white hover:bg-white/5 rounded-xl transition-all font-bold text-sm">
          <LogOut size={18} />
          <span>Exit Interface</span>
        </button>
      </div>
    </div>
  );
}
