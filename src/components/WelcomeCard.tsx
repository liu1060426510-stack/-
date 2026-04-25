import React, { useState, useEffect } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import { generateWelcomeMessage } from '../services/geminiService';

interface WelcomeCardProps {
  user: { name: string; points: number; vipLevel: string };
}

export function WelcomeCard({ user }: WelcomeCardProps) {
  const [message, setMessage] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchGreeting() {
      setLoading(true);
      const greeting = await generateWelcomeMessage(user);
      setMessage(greeting);
      setLoading(false);
    }
    fetchGreeting();
  }, [user]);

  return (
    <div className="relative overflow-hidden bg-white/10 backdrop-blur-3xl rounded-[2.5rem] p-10 text-white border border-white/20 shadow-2xl">
      {/* Decorative Orbs */}
      <div className="absolute top-[-20%] right-[-10%] w-[40%] h-[120%] bg-indigo-500/10 rounded-full blur-[80px] pointer-events-none"></div>
      
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-indigo-500/20 p-2 rounded-lg border border-indigo-500/30">
            <Sparkles className="text-indigo-400" size={20} />
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400/80">AI Cognitive Feedback</span>
        </div>
        
        {loading ? (
          <div className="flex items-center gap-4">
            <Loader2 className="animate-spin text-indigo-400" size={32} />
            <p className="text-2xl font-medium text-slate-400 animate-pulse">Synchronizing neural greetings...</p>
          </div>
        ) : (
          <div className="max-w-3xl">
            <h2 className="text-4xl font-black mb-6 tracking-tight">System Access Granted, <span className="text-indigo-400">{user.name}</span>.</h2>
            <p className="text-xl text-slate-300 leading-relaxed font-medium">
              {message}
            </p>
          </div>
        )}
      </div>

      <div className="mt-10 flex gap-4 relative z-10">
        <button className="bg-white text-slate-950 px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-wider hover:bg-indigo-50 transition-all shadow-xl shadow-white/10 active:scale-95">
          Initialize Hub
        </button>
        <button className="bg-white/5 text-white border border-white/10 backdrop-blur-md px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-wider hover:bg-white/10 transition-all active:scale-95">
          Global Tasks
        </button>
      </div>
    </div>
  );
}
