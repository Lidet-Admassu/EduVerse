"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play, CheckCircle, ShieldCheck, Zap, GraduationCap } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 px-6 overflow-hidden flex items-center">
      {/* Background elements */}
      <div className="glow-mesh">
        <div className="glow-orb w-[500px] h-[500px] bg-primary/20 -top-20 -left-20" />
        <div className="glow-orb w-[400px] h-[400px] bg-secondary/20 top-1/2 -right-20" />
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6">
            <Zap className="w-4 h-4 text-secondary fill-secondary" />
            <span className="text-xs font-semibold uppercase tracking-wider text-secondary">
              Built on Solana
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Your Degree. <br />
            <span className="text-gradient">Forever Yours.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted mb-10 max-w-xl leading-relaxed">
            EduVerse turns university credentials into secure Soulbound NFTs on Solana — 
            instantly verifiable, permanently owned, and impossible to fake.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-bold flex items-center justify-center gap-2 hover:scale-105 transition-transform shadow-lg shadow-primary/25">
              Get Started <ArrowRight className="w-5 h-5" />
            </button>
            <button className="px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-bold flex items-center justify-center gap-2 hover:bg-white/10 transition-colors">
              <Play className="w-5 h-5 fill-white" /> Watch Demo
            </button>
          </div>

          <div className="mt-12 flex items-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all">
            <CheckCircle className="w-6 h-6" />
            <ShieldCheck className="w-6 h-6" />
            <span className="text-sm font-medium tracking-widest uppercase">Verified by 50+ Universities</span>
          </div>
        </motion.div>

        {/* Right Visual (Credential Card) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotateY: 10 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative perspective-1000"
        >
          <motion.div
            animate={{ 
              y: [0, -20, 0],
              rotateX: [0, 5, 0],
              rotateY: [0, -5, 0]
            }}
            transition={{ 
              duration: 6, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="glass p-8 rounded-[2rem] w-full max-w-md mx-auto relative z-10 overflow-hidden group shadow-2xl shadow-primary/10"
          >
            {/* Card Background Glow */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/40 transition-colors" />
            <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-secondary/20 rounded-full blur-3xl group-hover:bg-secondary/40 transition-colors" />

            <div className="flex justify-between items-start mb-8">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center border border-white/20">
                <GraduationCap className="text-primary w-7 h-7" />
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted">Token ID</span>
                <span className="text-xs font-mono text-white">#SOL-8294-EDU</span>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted block mb-1">Student Name</label>
                <div className="text-2xl font-bold">Alex Thompson</div>
              </div>
              
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted block mb-1">University</label>
                <div className="text-lg font-semibold text-white/90">Stanford University</div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-muted block mb-1">Degree</label>
                  <div className="font-semibold">M.S. Computer Science</div>
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-muted block mb-1">Date</label>
                  <div className="font-semibold">June 2026</div>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4 text-secondary" />
                </div>
                <span className="text-xs font-bold text-secondary uppercase tracking-wider">Verified Credential</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-black flex items-center justify-center border border-white/10">
                  <div className="w-3 h-3 rounded-full bg-gradient-to-r from-primary to-secondary" />
                </div>
                <span className="text-[10px] font-bold text-muted uppercase">Soulbound NFT</span>
              </div>
            </div>

            {/* Glowing border effect */}
            <div className="absolute inset-0 border border-white/20 rounded-[2rem] pointer-events-none group-hover:border-primary/40 transition-colors" />
          </motion.div>

          {/* Decorative elements behind card */}
          <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/5 blur-[100px] rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
