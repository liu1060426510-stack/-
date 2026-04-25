import React, { useState } from 'react';
import { User, Shield, Bell, Globe, Camera, Save, Fingerprint } from 'lucide-react';
import { cn } from '../lib/utils';

export function ProfileView() {
  const [profile, setProfile] = useState({
    name: "Alex Chen",
    bio: "Pro-gamer and system architect specializing in PopQuest neural structures.",
    email: "alex.chen@popquest.io",
    language: "English",
    notifications: true,
    privacy: "Public"
  });

  return (
    <div className="space-y-12 relative z-10 max-w-4xl mx-auto">
      <header>
        <h1 className="text-5xl font-black text-white mb-2 italic uppercase tracking-tighter">User Identity</h1>
        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Manage your neural profile and system permissions.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left Column: Avatar & Basic Info */}
        <div className="lg:col-span-1 space-y-8">
          <div className="glass-card p-8 border-white/5 text-center flex flex-col items-center">
            <div className="relative group cursor-pointer mb-6">
              <div className="w-32 h-32 rounded-full border-4 border-indigo-500 overflow-hidden shadow-2xl transition-transform group-hover:scale-105">
                 <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="Avatar" />
              </div>
              <div className="absolute bottom-0 right-0 p-2 bg-indigo-600 rounded-lg shadow-xl border border-white/20">
                <Camera size={16} />
              </div>
            </div>
            <h2 className="text-2xl font-black italic tracking-tight">{profile.name}</h2>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400 mt-1">Status: Authorized_User</p>
            
            <div className="grid grid-cols-2 gap-4 w-full mt-8 border-t border-white/5 pt-8">
              <div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Rank</p>
                <p className="font-bold text-white">#422</p>
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">XP</p>
                <p className="font-bold text-white">12,450</p>
              </div>
            </div>
          </div>

          <div className="glass-card p-8 border-white/5 space-y-6">
            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400 border-b border-white/5 pb-4">Security Protocol</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Shield size={18} className="text-emerald-500" />
                <span className="text-xs font-bold text-slate-300 italic">Two-Factor Active</span>
              </div>
              <div className="flex items-center gap-3">
                <Fingerprint size={18} className="text-indigo-400" />
                <span className="text-xs font-bold text-slate-300 italic">Biometric Authorized</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Settings */}
        <div className="lg:col-span-2 space-y-8">
          <div className="glass-card p-10 border-white/5 space-y-8">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Public Name</label>
                  <input 
                    type="text" 
                    value={profile.name}
                    onChange={(e) => setProfile({...profile, name: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-indigo-500 outline-none font-bold"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">System Email</label>
                  <input 
                    type="email" 
                    value={profile.email}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm opacity-50 cursor-not-allowed font-bold"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Neural Bio</label>
                  <textarea 
                    value={profile.bio}
                    onChange={(e) => setProfile({...profile, bio: e.target.value})}
                    rows={3}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-indigo-500 outline-none font-bold italic"
                  />
                </div>
             </div>

             <div className="space-y-6 pt-6 border-t border-white/5">
                <h4 className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em]">Preferences</h4>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-4">
                    <Bell size={20} className="text-slate-400" />
                    <div>
                      <p className="text-sm font-bold">Neural Alerts</p>
                      <p className="text-[10px] text-slate-500">Enable system-wide notifications</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setProfile({...profile, notifications: !profile.notifications})}
                    className={cn(
                      "w-12 h-6 rounded-full transition-all relative flex items-center px-1",
                      profile.notifications ? "bg-indigo-600" : "bg-slate-700"
                    )}
                  >
                    <div className={cn(
                      "w-4 h-4 bg-white rounded-full transition-all shadow-md",
                      profile.notifications ? "translate-x-6" : "translate-x-0"
                    )} />
                  </button>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-4">
                    <Globe size={20} className="text-slate-400" />
                    <div>
                      <p className="text-sm font-bold">Language Protocol</p>
                      <p className="text-[10px] text-slate-500">Selected system dialect</p>
                    </div>
                  </div>
                  <select 
                    value={profile.language}
                    onChange={(e) => setProfile({...profile, language: e.target.value})}
                    className="bg-black/40 border border-white/10 rounded-lg px-3 py-1.5 text-xs font-bold outline-none"
                  >
                    <option>English</option>
                    <option>繁體中文</option>
                    <option>日本語</option>
                  </select>
                </div>
             </div>

             <button className="w-full bg-indigo-600 text-white rounded-2xl py-4 font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 shadow-xl shadow-indigo-600/20 hover:bg-indigo-500 transition-all active:scale-95">
               <Save size={16} />
               Verify & Sync Profile
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}
