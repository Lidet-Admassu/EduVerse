"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wallet, Smartphone, ShieldCheck, Check, Power, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function WalletConnectSection() {
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnect = () => {
    setIsConnecting(true);
    setTimeout(() => {
      setIsConnecting(false);
      setIsConnected(true);
    }, 2000);
  };

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="glow-mesh">
        <div className="glow-orb w-[600px] h-[600px] bg-secondary/10 bottom-0 left-1/4" />
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Your Wallet is Your ID.</h2>
            <p className="text-muted text-lg mb-8 leading-relaxed">
              Forget usernames and passwords. In the world of EduVerse, your wallet works like 
              your account login—only it's much more secure and you own it entirely.
            </p>

            <div className="space-y-4 mb-10">
              {[
                { icon: ShieldCheck, title: "Zero Passwords", desc: "One-click login using cryptography." },
                { icon: Smartphone, title: "Mobile Ready", desc: "Access your degrees on any device, anywhere." },
                { icon: Check, title: "Total Control", desc: "Only you can decide who sees your credentials." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start p-4 rounded-2xl hover:bg-white/5 transition-colors group">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold">{item.title}</h4>
                    <p className="text-sm text-muted">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs text-muted flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              Integrated with @solana/wallet-adapter for maximum security.
            </p>
          </motion.div>

          {/* Interaction Visual */}
          <div className="relative flex justify-center">
            <div className="w-full max-w-sm glass rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden">
              {/* Fake Wallet UI */}
              <div className="flex items-center justify-between mb-10">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary" />
                  <span className="font-bold text-lg">Phantom</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                   <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                </div>
              </div>

              <div className="space-y-6">
                 <div className="text-center">
                    <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 mx-auto mb-4 flex items-center justify-center overflow-hidden">
                       <AnimatePresence mode="wait">
                         {isConnected ? (
                           <motion.div 
                             key="connected"
                             initial={{ scale: 0 }}
                             animate={{ scale: 1 }}
                             className="w-full h-full bg-secondary/20 flex items-center justify-center"
                           >
                             <Check className="w-10 h-10 text-secondary" />
                           </motion.div>
                         ) : (
                           <motion.div 
                             key="disconnected"
                             initial={{ scale: 0 }}
                             animate={{ scale: 1 }}
                             className="flex flex-col items-center"
                           >
                             <Wallet className="w-10 h-10 text-muted" />
                           </motion.div>
                         )}
                       </AnimatePresence>
                    </div>
                    <h3 className="text-xl font-bold mb-1">
                      {isConnected ? "Wallet Connected" : "Connect to EduVerse"}
                    </h3>
                    <p className="text-sm text-muted">
                      {isConnected ? "Ready to view credentials" : "Select a wallet to continue"}
                    </p>
                 </div>

                 <div className="space-y-3">
                    {!isConnected ? (
                      <button 
                        onClick={handleConnect}
                        disabled={isConnecting}
                        className={cn(
                          "w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all relative overflow-hidden",
                          isConnecting ? "bg-white/10 text-muted" : "bg-primary text-white hover:scale-[1.02] shadow-lg shadow-primary/20"
                        )}
                      >
                        {isConnecting ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Connecting...
                          </>
                        ) : (
                          <>
                             Connect Wallet <ChevronRight className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    ) : (
                      <button 
                        onClick={() => setIsConnected(false)}
                        className="w-full py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-bold flex items-center justify-center gap-2 hover:bg-red-500/10 hover:border-red-500/20 hover:text-red-400 transition-all"
                      >
                        <Power className="w-4 h-4" /> Disconnect
                      </button>
                    )}
                 </div>

                 <div className="pt-6 border-t border-white/10 flex justify-center gap-6 grayscale opacity-50">
                    <div className="w-8 h-8 rounded-lg bg-white/10" />
                    <div className="w-8 h-8 rounded-lg bg-white/10" />
                    <div className="w-8 h-8 rounded-lg bg-white/10" />
                 </div>
              </div>

              {/* Decorative side elements */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 blur-3xl -z-10" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-secondary/10 blur-3xl -z-10" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
