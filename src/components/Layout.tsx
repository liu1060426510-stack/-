import React from 'react';
import { Sidebar } from './Sidebar';
import { Search, Bell, User } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeSection: string;
  setActiveSection: (section: string) => void;
  language: string;
  setLanguage: (lang: string) => void;
}

export function Layout({ children, activeSection, setActiveSection, language, setLanguage }: LayoutProps) {
  return (
    <div className="flex bg-slate-950 min-h-screen text-slate-100 font-sans relative overflow-hidden">
      {/* Mesh Background */}
      <div className="mesh-gradient">
        <div className="mesh-blob-1" />
        <div className="mesh-blob-2" />
      </div>

      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <div className="flex-1 flex flex-col relative z-10">
        <header className="h-16 glass-header px-8 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center bg-white/5 border border-white/5 rounded-full px-4 py-1.5 w-96 backdrop-blur-sm">
            <Search className="text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search assets, maps, or players..." 
              className="bg-transparent border-none focus:ring-0 text-xs ml-2 w-full outline-none placeholder:text-slate-500"
            />
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-2 py-1">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Lang:</span>
              <select 
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-transparent border-none focus:ring-0 text-[10px] font-black text-indigo-400 outline-none cursor-pointer uppercase"
              >
                <option value="EN">EN</option>
                <option value="TW">TW</option>
                <option value="JP">JP</option>
              </select>
            </div>

            <button className="relative text-slate-400 hover:text-white transition-colors">
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-indigo-500 rounded-full" />
            </button>
            <div 
              onClick={() => setActiveSection('profile')}
              className="flex items-center gap-3 pl-6 cursor-pointer group active:scale-95 transition-transform"
            >
              <div className="text-right">
                <p className="text-sm font-bold group-hover:text-indigo-400 transition-colors">Alex Chen</p>
                <p className="text-[10px] uppercase font-mono tracking-tighter text-slate-500 leading-none">Status: Online</p>
              </div>
              <div className="w-9 h-9 rounded-full bg-white/10 border border-white/10 overflow-hidden shadow-lg backdrop-blur-md ring-2 ring-transparent group-hover:ring-indigo-500/50 transition-all">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="Avatar" />
              </div>
            </div>
          </div>
        </header>
        
        <main className="p-8 pb-16 overflow-y-auto">
          {children}
        </main>

        <footer className="h-10 bg-black/20 flex items-center justify-between px-8 text-[11px] text-slate-500 font-mono mt-auto relative z-10">
          <div className="flex gap-4 uppercase tracking-widest">
            <span>PopQuest Core v2.4</span>
            <span className="opacity-50">|</span>
            <span>Region: ASIA-N1</span>
          </div>
          <div className="flex gap-4 uppercase tracking-widest">
            <span className="text-emerald-500">● System Nominal</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
