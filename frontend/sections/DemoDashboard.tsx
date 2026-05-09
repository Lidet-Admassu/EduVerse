"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, GraduationCap, Users, ShieldCheck, 
  ArrowUpRight, Clock, MoreVertical, Bell, Search,
  ExternalLink, BarChart3, Fingerprint
} from "lucide-react";

export default function DemoDashboard() {
  return (
    <section id="demo" className="py-24 px-6 bg-white/[0.02] border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Enterprise-Ready Dashboard.</h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            A beautiful, intuitive interface for students to manage their legacy and universities to issue the future.
          </p>
        </div>

        <div className="glass rounded-[3rem] overflow-hidden shadow-2xl relative">
          {/* Dashboard Header/Nav */}
          <div className="border-b border-white/10 p-6 flex items-center justify-between">
            <div className="flex items-center gap-6">
               <div className="flex items-center gap-2">
                 <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-white" />
                 </div>
                 <span className="font-bold hidden sm:inline">EduVerse Admin</span>
               </div>
               <nav className="hidden md:flex items-center gap-4">
                  {["Overview", "Credentials", "Analytics", "Settings"].map((item, i) => (
                    <span key={i} className={`text-xs font-semibold px-3 py-1 rounded-full ${i === 0 ? "bg-white/10 text-white" : "text-muted hover:text-white cursor-pointer"}`}>
                      {item}
                    </span>
                  ))}
               </nav>
            </div>
            <div className="flex items-center gap-4">
               <div className="relative hidden sm:block">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                  <input className="bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-xs focus:outline-none focus:border-primary/50 w-64" placeholder="Search students..." />
               </div>
               <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                  <Bell className="w-4 h-4 text-muted" />
               </div>
               <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/50 to-secondary/50 border border-white/20" />
            </div>
          </div>

          {/* Dashboard Content */}
          <div className="p-8 grid lg:grid-cols-4 gap-8">
            
            {/* Sidebar / Stats */}
            <div className="lg:col-span-1 space-y-6">
               <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
                  <div className="text-muted text-xs font-bold uppercase mb-1">Total Credentials</div>
                  <div className="text-3xl font-bold flex items-end gap-2">
                    1,284
                    <span className="text-green-400 text-xs font-bold flex items-center mb-1">
                      <ArrowUpRight className="w-3 h-3" /> +12%
                    </span>
                  </div>
               </div>
               
               <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
                  <div className="text-muted text-xs font-bold uppercase mb-1">Verification Speed</div>
                  <div className="text-3xl font-bold">0.8s</div>
                  <div className="mt-2 h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                     <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: "92%" }}
                        className="h-full bg-secondary"
                     />
                  </div>
               </div>

               <div className="p-6 rounded-3xl bg-primary/10 border border-primary/20 relative overflow-hidden group">
                  <div className="relative z-10">
                    <div className="text-primary text-xs font-bold uppercase mb-1">Network Status</div>
                    <div className="text-xl font-bold flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                      Solana Mainnet
                    </div>
                  </div>
                  <BarChart3 className="absolute -right-4 -bottom-4 w-24 h-24 text-primary opacity-10 group-hover:scale-110 transition-transform" />
               </div>
            </div>

            {/* Main Section */}
            <div className="lg:col-span-3 space-y-8">
               <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold">Recent Issuance</h3>
                  <button className="text-xs font-bold text-primary hover:underline">View All</button>
               </div>

               {/* Table Mockup */}
               <div className="space-y-4">
                  {[
                    { name: "Jessica Chen", degree: "M.S. Physics", id: "0x82...1a", status: "Verified" },
                    { name: "Marco Rossi", degree: "B.A. Economics", id: "0x33...f9", status: "Verified" },
                    { name: "Sarah Miller", degree: "Ph.D. Biology", id: "0x12...e4", status: "Processing" },
                  ].map((row, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between hover:bg-white/[0.08] transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                          <Fingerprint className="w-5 h-5 text-muted" />
                        </div>
                        <div>
                          <div className="font-bold text-sm">{row.name}</div>
                          <div className="text-xs text-muted">{row.degree}</div>
                        </div>
                      </div>
                      
                      <div className="hidden sm:block">
                        <div className="text-xs text-muted font-mono">{row.id}</div>
                      </div>

                      <div className="flex items-center gap-6">
                        <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${row.status === 'Verified' ? 'bg-secondary/20 text-secondary' : 'bg-white/10 text-muted'}`}>
                          {row.status}
                        </div>
                        <MoreVertical className="w-4 h-4 text-muted cursor-pointer" />
                      </div>
                    </motion.div>
                  ))}
               </div>

               {/* Analytics Preview Card */}
               <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-8 rounded-[2rem] glass border-white/5 relative overflow-hidden group">
                     <div className="absolute top-0 right-0 p-4">
                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                           <ShieldCheck className="w-5 h-5 text-secondary" />
                        </div>
                     </div>
                     <h4 className="text-lg font-bold mb-2">Instant Verification</h4>
                     <p className="text-sm text-muted mb-6">Recruiters can verify credentials directly from this portal with a single click.</p>
                     <button className="flex items-center gap-2 text-xs font-bold text-white group-hover:text-primary transition-colors">
                        Launch Verification Portal <ExternalLink className="w-3 h-3" />
                     </button>
                  </div>

                  <div className="p-8 rounded-[2rem] bg-white/5 border border-white/5 relative overflow-hidden group">
                     <div className="absolute top-0 right-0 p-4">
                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                           <LayoutDashboard className="w-5 h-5 text-accent" />
                        </div>
                     </div>
                     <h4 className="text-lg font-bold mb-2">Student Insights</h4>
                     <p className="text-sm text-muted mb-6">Track how many employers have viewed and verified your digital credentials.</p>
                     <div className="flex gap-1 h-8 items-end">
                        {[40, 70, 45, 90, 65, 80, 55].map((h, i) => (
                          <motion.div 
                            key={i}
                            initial={{ height: 0 }}
                            whileInView={{ height: `${h}%` }}
                            className="flex-1 bg-accent/40 rounded-t-sm"
                          />
                        ))}
                     </div>
                  </div>
               </div>
            </div>

          </div>

          {/* Decorative background for the section */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 -z-10" />
        </div>
      </div>
    </section>
  );
}
