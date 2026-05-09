"use client";

import React from "react";
import { motion } from "framer-motion";
import { Lock, Unlock, Link as LinkIcon, ShieldAlert, Heart, Info } from "lucide-react";

export default function SoulboundSection() {
  return (
    <section id="soulbound" className="py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Visual Side */}
          <div className="relative flex justify-center">
             {/* Background glow */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
             
             <div className="relative z-10 w-full max-w-md">
                {/* Wallet Mockup */}
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="glass p-6 rounded-[2.5rem] shadow-2xl relative overflow-hidden"
                >
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center">
                         <div className="w-6 h-6 rounded-full bg-secondary" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-muted uppercase">Connected Wallet</div>
                        <div className="text-sm font-mono">0x71...492b</div>
                      </div>
                    </div>
                    <Lock className="w-5 h-5 text-muted" />
                  </div>

                  {/* Soulbound NFT Card */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-gradient-to-br from-primary to-accent p-[1px] rounded-3xl"
                  >
                    <div className="bg-background rounded-3xl p-6 relative overflow-hidden">
                      {/* Glow Overlay */}
                      <div className="absolute inset-0 bg-primary/5" />
                      
                      <div className="flex justify-between mb-6">
                        <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                          <Lock className="w-5 h-5 text-primary" />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-white/5 rounded-full border border-white/10">Soulbound</span>
                      </div>

                      <div className="h-40 rounded-2xl bg-white/5 border border-white/10 mb-6 flex items-center justify-center relative group">
                        <motion.div
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 3, repeat: Infinity }}
                        >
                          <Lock className="w-16 h-16 text-primary opacity-50" />
                        </motion.div>
                        {/* Connection lines visual */}
                        <div className="absolute inset-0 overflow-hidden pointer-events-none">
                           {[...Array(3)].map((_, i) => (
                             <motion.div 
                               key={i}
                               animate={{ 
                                 x: [-100, 400],
                                 opacity: [0, 0.5, 0]
                               }}
                               transition={{ 
                                 duration: 4, 
                                 delay: i * 1.5, 
                                 repeat: Infinity,
                                 ease: "linear"
                               }}
                               className="absolute h-[1px] w-40 bg-gradient-to-r from-transparent via-primary/50 to-transparent"
                               style={{ top: `${30 + i * 20}%` }}
                             />
                           ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="h-4 w-2/3 bg-white/10 rounded-full" />
                        <div className="h-3 w-1/2 bg-white/5 rounded-full" />
                      </div>
                    </div>
                  </motion.div>

                  <div className="mt-8 grid grid-cols-2 gap-4">
                     <div className="flex flex-col gap-1 items-center justify-center p-4 rounded-2xl border border-dashed border-white/10">
                        <Unlock className="w-5 h-5 text-red-400 opacity-30" />
                        <span className="text-[10px] font-bold text-muted uppercase">Transferable</span>
                        <span className="text-sm font-bold text-red-400">Locked</span>
                     </div>
                     <div className="flex flex-col gap-1 items-center justify-center p-4 rounded-2xl border border-primary/20 bg-primary/5">
                        <Heart className="w-5 h-5 text-primary" />
                        <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Ownership</span>
                        <span className="text-sm font-bold">Permanent</span>
                     </div>
                  </div>
                </motion.div>

                {/* Info tooltips */}
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                  className="absolute -right-8 top-1/4 glass p-4 rounded-2xl max-w-[160px] shadow-xl border-primary/20"
                >
                  <div className="flex items-start gap-3">
                    <ShieldAlert className="w-5 h-5 text-primary shrink-0" />
                    <p className="text-[10px] font-medium leading-tight">
                      Cannot be moved, sold, or taken away by anyone.
                    </p>
                  </div>
                </motion.div>
             </div>
          </div>

          {/* Text Side */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <LinkIcon className="w-4 h-4 text-primary" />
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                Tied to your identity
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Not Just a PDF. <br />
              <span className="text-gradient">A Permanent Digital Identity.</span>
            </h2>

            <p className="text-muted text-lg mb-8 leading-relaxed">
              In the traditional world, a university can revoke a degree, or you can lose a certificate. 
              In EduVerse, once a credential enters your wallet, it's yours forever. 
              We use <span className="text-white font-semibold">Soulbound NFTs</span> — tokens that are permanently tied to 
              your digital identity and cannot be transferred.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <ShieldAlert className="text-secondary w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Untransferable Ownership</h4>
                  <p className="text-muted text-sm">Nobody can move it, edit it, or take it away — not even the university that issued it.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Heart className="text-accent w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Proof of Reputation</h4>
                  <p className="text-muted text-sm">It doesn't represent money; it represents you. It's your digital soul in the academic world.</p>
                </div>
              </div>
            </div>

            <div className="mt-12 p-6 rounded-3xl glass border-primary/20 flex gap-4 items-start">
               <Info className="w-6 h-6 text-primary shrink-0" />
               <p className="text-sm font-medium italic">
                 "Think of it as a tattoo on the blockchain. It's permanent, it's personal, and it's proof of who you are."
               </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
