import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/sections/HeroSection";
import TabsSection from "@/sections/TabsSection";
import SoulboundSection from "@/sections/SoulboundSection";
import WalletConnectSection from "@/sections/WalletConnectSection";
import DemoDashboard from "@/sections/DemoDashboard";
import { ImpactStats, CTASection } from "@/sections/ImpactStats";

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative selection:bg-primary/30 selection:text-white">
      {/* Dynamic Background Mesh */}
      <div className="fixed inset-0 bg-gradient-mesh pointer-events-none -z-10" />
      
      <Navbar />
      
      <div className="relative z-10">
        <HeroSection />
        <TabsSection />
        <SoulboundSection />
        <WalletConnectSection />
        <DemoDashboard />
        <ImpactStats />
        <CTASection />
      </div>

      <Footer />
    </main>
  );
}
