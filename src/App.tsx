/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Share2, Settings, Github } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-dark-bg text-white relative overflow-hidden flex flex-col items-center py-12 px-6">
      {/* Background Atmosphere */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-[20%] left-[10%] w-[40rem] h-[40rem] bg-neon-green/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[20%] right-[10%] w-[30rem] h-[30rem] bg-neon-pink/10 rounded-full blur-[100px] animate-pulse [animation-delay:2s]" />
        
        {/* Subtle Grid */}
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ 
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }} 
        />
      </div>

      {/* Header */}
      <header className="relative z-10 w-full max-w-6xl flex justify-between items-center mb-16">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-neon-green rounded-xl rotate-12 flex items-center justify-center shadow-[0_0_20px_rgba(57,255,20,0.4)]">
            <Settings className="text-black w-6 h-6 animate-spin-slow" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tighter uppercase italic leading-none">Neon Slither</h1>
            <p className="text-[10px] uppercase tracking-[0.4em] text-neon-green/60 font-mono">Quantum Beats System v1.0</p>
          </div>
        </div>
        
        <nav className="flex items-center gap-6">
          <button className="text-white/40 hover:text-white transition-colors"><Share2 className="w-5 h-5" /></button>
          <button className="text-white/40 hover:text-white transition-colors"><Github className="w-5 h-5" /></button>
          <div className="h-8 w-[1px] bg-white/10" />
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-white/40 uppercase font-mono tracking-widest">System Latency</span>
            <span className="text-xs text-neon-green font-mono">14ms</span>
          </div>
        </nav>
      </header>

      {/* Main Content Layout */}
      <main className="relative z-10 w-full max-w-6xl flex flex-col lg:flex-row gap-12 items-center lg:items-start justify-center">
        
        {/* Left Section: Stats & Info (Desktop only) */}
        <motion.section 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden lg:flex flex-col gap-8 w-64"
        >
          <div className="p-6 bg-white/5 border border-white/5 rounded-2xl backdrop-blur-md">
            <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-white/40 mb-4">Game Protocol</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-white/60">Game Speed</span>
                <span className="text-neon-blue">1.0x</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-white/60">Difficulty</span>
                <span className="text-neon-pink">HARD</span>
              </div>
              <div className="h-[1px] bg-white/5" />
              <div className="text-[10px] text-white/30 font-mono leading-relaxed">
                COLLECT DATA NODES TO UPGRADE CORE INTEGRITY. AVOID SYSTEM BOUNDARIES & SELF-COLLISION.
              </div>
            </div>
          </div>
          
          <div className="p-6 bg-white/5 border border-white/5 rounded-2xl backdrop-blur-md">
            <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-white/40 mb-4">Neural Link</h3>
            <div className="flex flex-col gap-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                  <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.random() * 100}%` }}
                      transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
                      className="h-full bg-neon-green/40" 
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Center Section: Snake Game */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1 flex justify-center"
        >
          <SnakeGame />
        </motion.section>

        {/* Right Section: Music Player */}
        <motion.section
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full lg:w-96 flex flex-col gap-6"
        >
          <MusicPlayer />
          
          <div className="p-6 bg-white/5 border border-white/5 rounded-2xl backdrop-blur-md">
            <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-white/40 mb-4">Session Analytics</h3>
            <div className="h-24 flex items-end gap-1 px-2">
              {[...Array(24)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ height: [`${20 + Math.random() * 60}%`, `${30 + Math.random() * 70}%`] }}
                  transition={{ duration: 0.5 + Math.random(), repeat: Infinity, repeatType: 'reverse' }}
                  className="flex-1 bg-neon-blue/20 rounded-t-sm"
                />
              ))}
            </div>
          </div>
        </motion.section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 mt-16 text-center text-[10px] text-white/20 font-mono uppercase tracking-[0.4em]">
        Design by Neon Nexus &copy; 2026 // Distributed via DeepMind Antigravity
      </footer>

      {/* Animated Spin Slow */}
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </div>
  );
}
