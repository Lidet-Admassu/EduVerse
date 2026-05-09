"use client";

import React from "react";
import Link from "next/link";
import {
  GraduationCap,
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="pt-24 pb-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">

          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center">
                <GraduationCap className="text-white w-5 h-5" />
              </div>

              <span className="text-xl font-bold tracking-tight text-white">
                EduVerse
              </span>
            </Link>

            <p className="text-gray-400 text-sm max-w-xs leading-relaxed mb-8">
              Empowering students through decentralized education.
            </p>

            <div className="flex gap-4">
              {[Github, Linkedin, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-purple-500/20 hover:border-purple-400/30 transition-all text-gray-400 hover:text-white"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}