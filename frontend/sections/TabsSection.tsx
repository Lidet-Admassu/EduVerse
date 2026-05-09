"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Info, AlertCircle, RefreshCw, Users, Layers, 
  Smartphone, Lock, Search, Globe, Building, 
  Briefcase, GraduationCap, Zap, Server, Shield, CheckCircle
} from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "what", label: "What is it?", icon: Info },
  { id: "problem", label: "Problem it solves", icon: AlertCircle },
  { id: "how", label: "How it works", icon: RefreshCw },
  { id: "who", label: "Who uses it?", icon: Users },
  { id: "tech", label: "Tech stack", icon: Layers },
];

export default function TabsSection() {
  const [activeTab, setActiveTab] = useState("what");

  const renderContent = () => {
    switch (activeTab) {
      case "what":
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <div>
              <h3 className="text-3xl font-bold mb-6">A Digital Passport for Your Education</h3>
              <p className="text-muted text-lg mb-8 leading-relaxed">
                EduVerse is a decentralized platform that turns academic achievements into permanent digital assets. 
                Instead of paper certificates that are easy to lose and hard to verify, we use blockchain technology 
                to ensure your hard-earned degree stays with you forever.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Shield, text: "Blockchain Secured" },
                  { icon: GraduationCap, text: "University Verified" },
                  { icon: Lock, text: "Permanent Ownership" },
                  { icon: Zap, text: "Instant Verification" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
                    <item.icon className="w-5 h-5 text-secondary" />
                    <span className="text-sm font-semibold">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-video glass rounded-2xl flex items-center justify-center p-8 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10" />
                <div className="relative flex flex-col items-center gap-4 text-center">
                   <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center border border-primary/30">
                     <Globe className="w-8 h-8 text-primary" />
                   </div>
                   <div className="font-bold text-xl">Globally Recognized</div>
                   <p className="text-sm text-muted">Your credentials work everywhere, from Silicon Valley to Singapore, without the need for manual university checks.</p>
                </div>
              </div>
            </div>
          </motion.div>
        );
      case "problem":
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid md:grid-cols-2 gap-8"
          >
            <div className="glass p-8 rounded-2xl border-red-500/10">
              <h4 className="text-red-400 font-bold mb-6 flex items-center gap-2">
                <AlertCircle className="w-5 h-5" /> Traditional Way
              </h4>
              <ul className="space-y-4">
                {[
                  "Fake degrees are easy to create",
                  "Manual verification takes weeks",
                  "Paper records can be lost or damaged",
                  "Universities charge for every transcript"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted">
                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass p-8 rounded-2xl border-green-500/10">
              <h4 className="text-green-400 font-bold mb-6 flex items-center gap-2">
                <CheckCircle className="w-5 h-5" /> EduVerse Way
              </h4>
              <ul className="space-y-4">
                {[
                  "Cryptographic proof makes faking impossible",
                  "Verification happens in milliseconds",
                  "Records are permanent on the blockchain",
                  "Student owns and shares for free"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted">
                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        );
      case "how":
        const steps = [
          { title: "Upload", desc: "University uploads credential data" },
          { title: "Convert", desc: "Data becomes a Soulbound NFT" },
          { title: "Mint", desc: "Recorded on Solana blockchain" },
          { title: "Receive", desc: "Student gets it in their wallet" },
          { title: "Share", desc: "Employer scans or views link" },
          { title: "Verify", desc: "On-chain proof confirmed instantly" }
        ];
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col gap-8"
          >
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {steps.map((step, i) => (
                <div key={i} className="relative group">
                  <div className="glass p-6 rounded-2xl text-center h-full flex flex-col items-center gap-3 group-hover:border-primary/50 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                      {i + 1}
                    </div>
                    <div>
                      <div className="font-bold text-sm mb-1">{step.title}</div>
                      <div className="text-[10px] text-muted leading-tight">{step.desc}</div>
                    </div>
                  </div>
                  {i < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 w-4 h-[2px] bg-white/10 -translate-y-1/2" />
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        );
      case "who":
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { title: "Students", icon: GraduationCap, desc: "Own your achievements forever. No more paying for transcripts." },
              { title: "Universities", icon: Building, desc: "Issue secure credentials in one click. Reduce admin overhead." },
              { title: "Employers", icon: Briefcase, desc: "Hire with 100% confidence. No more manual verification calls." },
              { title: "Admin", icon: Smartphone, desc: "Manage everything through a clean, modern dashboard." }
            ].map((card, i) => (
              <div key={i} className="glass p-8 rounded-3xl hover:bg-white/5 transition-colors group">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <card.icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="text-xl font-bold mb-3">{card.title}</h4>
                <p className="text-muted text-sm leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </motion.div>
        );
      case "tech":
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { name: "Next.js", icon: Zap, desc: "Lightning fast frontend framework." },
              { name: "Solana", icon: Globe, desc: "Cheap & fast blockchain storage." },
              { name: "Framer Motion", icon: Smartphone, desc: "Premium, smooth animations." },
              { name: "Tailwind CSS", icon: Layers, desc: "Clean & modern styling engine." },
              { name: "Wallet Adapter", icon: Shield, desc: "Secure Web3 login system." },
              { name: "IPFS", icon: Server, desc: "Decentralized file storage." },
              { name: "Lucide React", icon: Info, desc: "Beautiful consistent iconography." },
              { name: "TypeScript", icon: Lock, desc: "Rock-solid code reliability." }
            ].map((tech, i) => (
              <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <tech.icon className="w-4 h-4 text-secondary" />
                  <span className="font-bold text-sm">{tech.name}</span>
                </div>
                <p className="text-[10px] text-muted leading-tight">{tech.desc}</p>
              </div>
            ))}
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <section id="how-it-works" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">How it all fits together.</h2>
        <p className="text-muted text-lg max-w-2xl mx-auto">
          We've built EduVerse to be powerful for developers, but simple for everyone else.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex items-center gap-2 px-6 py-3 rounded-full transition-all text-sm font-semibold",
              activeTab === tab.id
                ? "bg-primary text-white shadow-lg shadow-primary/20"
                : "bg-white/5 text-muted hover:bg-white/10 hover:text-white"
            )}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="glass p-1 rounded-[2.5rem]">
        <div className="bg-background rounded-[2.25rem] p-8 md:p-12 overflow-hidden min-h-[400px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {renderContent()}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
