"use client";

import React from "react";
import { motion } from "framer-motion";
import { FileX, Zap, Globe, Users, ArrowRight, Github, Linkedin, Mail } from "lucide-react";

export function ImpactStats() {
  const stats = [
    { label: "Eliminates", value: "Fake Degrees", icon: FileX, desc: "100% cryptographic certainty for every credential issued." },
    { label: "Reduces", value: "Verification Time", icon: Zap, desc: "From weeks of manual checks to under 1 second on-chain." },
    { label: "Global", value: "Credential Access", icon: Globe, desc: "Verify anywhere in the world without geographic boundaries." },
    { label: "Student", value: "Owned Records", icon: Users, desc: "Full autonomy over who can access your academic achievements." }
  ];

  return (
    <section id="impact" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group"
          >
            <div className="mb-6 w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-primary/20 transition-all group-hover:scale-110">
              <stat.icon className="w-7 h-7 text-primary" />
            </div>
            <div className="text-xs font-bold text-muted uppercase tracking-widest mb-1">{stat.label}</div>
            <div className="text-2xl font-bold mb-3">{stat.value}</div>
            <p className="text-sm text-muted leading-relaxed">{stat.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function CTASection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto relative rounded-[3rem] overflow-hidden">
        {/* Animated background for CTA */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-90" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
        
        <div className="relative z-10 px-8 py-20 text-center flex flex-col items-center">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-6xl font-bold text-white mb-8 max-w-3xl leading-tight"
          >
            Education Credentials Finally Belong to Students.
          </motion.h2>
          
          <p className="text-white/80 text-lg md:text-xl mb-12 max-w-2xl">
            Join the decentralized education revolution. Start issuing, owning, and sharing secure credentials today.
          </p>

          <div className="flex flex-col sm:flex-row gap-6">
            <button className="px-10 py-5 rounded-full bg-white text-primary font-bold text-lg hover:scale-105 transition-transform shadow-xl">
              Launch App
            </button>
            <div className="flex gap-4">
              <button className="w-16 h-16 rounded-full bg-black/20 border border-white/20 flex items-center justify-center hover:bg-black/40 transition-colors">
                <Github className="w-6 h-6 text-white" />
              </button>
              <button className="w-16 h-16 rounded-full bg-black/20 border border-white/20 flex items-center justify-center hover:bg-black/40 transition-colors">
                <Mail className="w-6 h-6 text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-[100px] pointer-events-none" />
      </div>
    </section>
  );
}
