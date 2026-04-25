import React from 'react';
import { Target, Swords, Trophy, Star, Play, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

interface GameCategory {
  title: string;
  description: string;
  icon: any;
  games: { id: string; name: string; type: string; color: string }[];
}

const categories: GameCategory[] = [
  {
    title: "Precision Challenge Zone",
    description: "Test your accuracy and reflexes with canvas-driven logic.",
    icon: Target,
    games: [
      { id: '1', name: "Balloon Pop", type: "Canvas Engine", color: "bg-red-500" },
      { id: '2', name: "Dart King", type: "Physics Multiplier", color: "bg-blue-500" },
      { id: '3', name: "Quick Shot", type: "Aim Logic", color: "bg-emerald-500" },
    ]
  },
  {
    title: "Classic Adventure Tier",
    description: "Classic board and arcade experiences reimagined.",
    icon: Swords,
    games: [
      { id: '4', name: "Meta Monopoly", type: "Strategy", color: "bg-amber-500" },
      { id: '5', name: "Platformer Run", type: "Phaser.js", color: "bg-purple-500" },
      { id: '6', name: "Memory Match", type: "Puzzle", color: "bg-pink-500" },
    ]
  },
  {
    title: "VIP Exclusive Draws",
    description: "High-stakes luck for our distinguished members.",
    icon: Trophy,
    games: [
      { id: '7', name: "Lucky Wheel", type: "VIP Only", color: "bg-slate-900" },
      { id: '8', name: "Mega Jackpot", type: "Daily Draw", color: "bg-indigo-600" },
    ]
  }
];

export function GamesView() {
  return (
    <div className="space-y-12 relative z-10">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-5xl font-black text-white mb-2 italic uppercase tracking-tighter">Combat & Strategy</h1>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Simulate, Compete, and Dominate the Leaderboards.</p>
        </div>
        <div className="hidden lg:block">
           <div className="glass-card p-4 border-white/5 flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Trophy className="text-amber-400" size={20} />
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Current Season</span>
              </div>
              <div className="h-6 w-[1px] bg-white/10" />
              <div className="text-right">
                <p className="text-xs font-black italic">Rank: #422</p>
                <p className="text-[10px] text-indigo-400 font-bold leading-none">Top 15% Global</p>
              </div>
           </div>
        </div>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-10">
        {/* Games List */}
        <div className="xl:col-span-3 space-y-12">
          {categories.map((cat, idx) => (
            <section key={idx} className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-3 glass-card rounded-2xl border-white/10 shadow-lg">
                  <cat.icon className="text-indigo-400" size={28} />
                </div>
                <div>
                  <h2 className="text-2xl font-black italic text-white uppercase tracking-tight">{cat.title}</h2>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">{cat.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {cat.games.map((game) => (
                  <div key={game.id} className="group glass-card p-6 border-white/5 hover:bg-white/[0.08] transition-all duration-500 transform hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                    <div className={`${game.color} w-full h-40 rounded-2xl mb-6 flex items-center justify-center relative overflow-hidden ring-1 ring-white/10`}>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <Target size={64} className="text-white/10 animate-pulse relative z-10" />
                    </div>
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h3 className="text-xl font-bold text-white tracking-tight">{game.name}</h3>
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mt-1">{game.type}</p>
                      </div>
                      <div className="flex items-center gap-1 text-amber-400 font-black bg-amber-400/10 border border-amber-400/20 px-2 py-1 rounded-lg">
                        <Star size={14} fill="currentColor" />
                        <span className="text-xs">4.9</span>
                      </div>
                    </div>
                    <button className="w-full bg-indigo-600 text-white rounded-xl py-4 font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 group-hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-600/20 active:scale-95">
                      <Play size={16} fill="currentColor" />
                      Launch Session
                      <ChevronRight size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Sidebar Leaderboard */}
        <div className="xl:col-span-1">
           <div className="glass-card p-8 border-white/5 sticky top-24">
              <h3 className="text-xl font-black italic uppercase flex items-center gap-3 tracking-tight mb-8">
                <Trophy className="text-amber-400" size={24} />
                Elite Ranks
              </h3>
              <div className="space-y-6">
                {[
                  { rank: 1, name: "Zypher_9", score: "94.2k", trend: "up", avatar: "1" },
                  { rank: 2, name: "NeonGhost", score: "88.5k", trend: "down", avatar: "2" },
                  { rank: 3, name: "Kuro_Tech", score: "82.1k", trend: "up", avatar: "3" },
                  { rank: 15, name: "Alex_Chen", score: "12.4k", trend: "up", avatar: "Alex", active: true },
                ].map((player, idx) => (
                  <div key={idx} className={cn(
                    "flex items-center justify-between p-3 rounded-2xl border transition-all",
                    player.active ? "bg-indigo-600/20 border-indigo-500/30 shadow-lg" : "bg-white/5 border-white/5"
                  )}>
                    <div className="flex items-center gap-3">
                       <span className={cn(
                         "text-[10px] font-black w-6 h-6 flex items-center justify-center rounded-lg border",
                         player.rank <= 3 ? "bg-amber-400 text-slate-900 border-amber-300" : "bg-white/5 text-slate-500 border-white/5"
                       )}>
                         {player.rank}
                       </span>
                       <div className="w-8 h-8 rounded-full bg-slate-800 p-0.5 border border-white/10">
                          <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${player.avatar}`} alt="Avatar" className="w-full h-full rounded-full" />
                       </div>
                       <div>
                          <p className="text-xs font-bold text-white">{player.name}</p>
                          <p className="text-[8px] font-black font-mono text-slate-500 uppercase tracking-widest">{player.score} XP</p>
                       </div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-8 bg-white/5 border border-white/10 text-slate-500 rounded-xl py-3 text-[10px] font-black uppercase tracking-widest hover:text-white hover:bg-white/10 transition-all">
                Access Full Ranks
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}
