"use client";

import React, { useState } from 'react';
import { 
  Trophy, 
  BookOpen, 
  Target, 
  Zap, 
  TrendingUp, 
  Users, 
  ShieldCheck,
  Compass
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function StrategicDashboard() {
  const [tier, setTier] = useState<1 | 2 | 3>(1);

  const stats = [
    { label: 'Revenue Firewall', value: '$32k / $100k', icon: ShieldCheck, color: '#5FB96A' },
    { label: 'Intelligence Nodes', value: '2 Active', icon: Zap, color: '#FBBF24' },
    { label: 'Tier 1 Outreach', value: '4 Pending', icon: Users, color: '#4B0082' },
  ];

  const ulyssesEpisodes = [
    { id: 1, name: 'Telemachus', status: 'Complete' },
    { id: 2, name: 'Nestor', status: 'In Progress' },
    { id: 3, name: 'Proteus', status: 'Locked' },
    { id: 4, name: 'Calypso', status: 'Locked' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-gray-100 p-6 md:p-12 font-sans selection:bg-[#5FB96A]/30">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tighter text-white">
            AIGORA <span className="text-[#5FB96A]">STRATEGIC COMMAND</span>
          </h1>
          <p className="text-gray-500 mt-1">Welcome back, Dr. Ennis. The infrastructure is stable.</p>
        </div>
        
        {/* Tier Selector */}
        <div className="flex bg-[#16161a] p-1 rounded-xl border border-gray-800">
          {[1, 2, 3].map((t) => (
            <button
              key={t}
              onClick={() => setTier(t as 1 | 2 | 3)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                tier === t 
                ? 'bg-[#4B0082] text-white shadow-lg' 
                : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              Tier {t}
            </button>
          ))}
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Core Stats */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Main Visualizer */}
          <section className="bg-gradient-to-br from-[#16161a] to-[#0a0a0c] p-8 rounded-3xl border border-gray-800 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <Compass size={120} className="text-[#5FB96A]" />
            </div>
            
            <div className="relative z-10">
              <h2 className="text-lg font-semibold text-gray-400 mb-6 flex items-center gap-2">
                <Target size={18} className="text-[#5FB96A]" />
                2026 Strategic Pulse
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {stats.map((stat, i) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    key={stat.label} 
                    className="space-y-2"
                  >
                    <p className="text-sm text-gray-500">{stat.label}</p>
                    <p className="text-2xl font-bold text-white tracking-tight">{stat.value}</p>
                    <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: i === 0 ? '32%' : i === 1 ? '60%' : '20%' }}
                        transition={{ duration: 1.5, ease: "circOut" }}
                        className="h-full" 
                        style={{ backgroundColor: stat.color }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Detailed Roadmap */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Ulysses Map */}
            <section className="bg-[#16161a] p-6 rounded-2xl border border-gray-800">
              <h3 className="text-md font-semibold mb-6 flex items-center gap-2">
                <BookOpen size={18} className="text-[#4B0082]" />
                Ulysses Reading Map
              </h3>
              <div className="space-y-4">
                {ulyssesEpisodes.map((ep) => (
                  <div key={ep.id} className="flex items-center justify-between group cursor-default">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-gray-600">0{ep.id}</span>
                      <span className={`${ep.status === 'Complete' ? 'text-[#5FB96A]' : ep.status === 'In Progress' ? 'text-white' : 'text-gray-600'}`}>
                        {ep.name}
                      </span>
                    </div>
                    <span className={`text-[10px] uppercase tracking-widest px-2 py-1 rounded bg-[#0a0a0c] border ${
                      ep.status === 'Complete' ? 'border-[#5FB96A]/20 text-[#5FB96A]' : 'border-gray-800 text-gray-600'
                    }`}>
                      {ep.status}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Market Intelligence */}
            <section className="bg-[#16161a] p-6 rounded-2xl border border-gray-800 flex flex-col justify-between">
              <div>
                <h3 className="text-md font-semibold mb-6 flex items-center gap-2">
                  <TrendingUp size={18} className="text-[#5FB96A]" />
                  Latest Strategic Insight
                </h3>
                <p className="text-gray-400 text-sm italic leading-relaxed">
                  "Institutional memory is the only asset that compounds in R&D. Every study graveyard is a $500k opportunity for THEUS."
                </p>
              </div>
              <button className="mt-8 w-full bg-white text-black py-3 rounded-xl font-bold text-sm hover:bg-[#5FB96A] hover:text-white transition-all active:scale-95">
                Generate Tier {tier} Proposal
              </button>
            </section>
          </div>
        </div>

        {/* Right Column: Ody Terminal */}
        <div className="lg:col-span-4 space-y-8">
          <section className="bg-[#0f172a] p-6 rounded-3xl border border-[#4B0082]/30 shadow-2xl shadow-[#4B0082]/5 h-full min-h-[500px] flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#5FB96A] animate-pulse" />
                <span className="text-xs font-mono text-[#5FB96A] uppercase tracking-widest">Ody Live</span>
              </div>
              <span className="text-[10px] font-mono text-gray-500">v2026.02.05</span>
            </div>
            
            <div className="flex-1 font-mono text-xs text-gray-400 space-y-4 overflow-hidden">
              <p className="text-blue-400">$ openclaw status --deep</p>
              <p>› Brain: Gemini 3 Flash</p>
              <p>› Heartbeat: Active (0s ago)</p>
              <p>› Goal: $2.5M Revenue Target</p>
              <div className="pt-4 border-t border-gray-800">
                <p className="text-[#5FB96A]">Next Objective:</p>
                <p className="text-white mt-1">Finalize Nestlé Outreach (Tier 1)</p>
              </div>
              <div className="pt-4">
                <p className="text-yellow-400">Personal Reminder:</p>
                <p className="text-white mt-1 italic">"Remember to swim today. Strategic clarity follows physical motion."</p>
              </div>
            </div>

            <div className="mt-auto pt-6">
              <div className="p-4 bg-[#1e293b] rounded-2xl border border-gray-700 flex items-center justify-between group hover:border-[#5FB96A] transition-all cursor-pointer">
                <span className="text-sm font-semibold">Open Voice Bridge</span>
                <Zap size={18} className="text-gray-500 group-hover:text-[#5FB96A]" />
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="mt-16 pt-8 border-t border-gray-900 text-center">
        <p className="text-gray-600 text-[10px] uppercase tracking-[0.2em]">
          &copy; 2026 Aigora Intelligence Infrastructure · Built by Ody
        </p>
      </footer>
    </div>
  );
}
