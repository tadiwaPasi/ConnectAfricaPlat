"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Smartphone, Globe, Shield } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-[500px] bg-primary/10 blur-[120px] rounded-full -z-10" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-secondary/10 blur-[100px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-surface border border-border text-primary text-xs font-bold mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span>POWERED BY CAFR TOKEN</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Empowering Africa's <span className="text-primary">Digital Economy</span>
          </h1>
          
          <p className="text-xl text-text-secondary mb-10 leading-relaxed max-w-xl">
            A blockchain-powered ecosystem solving real infrastructure and financial access problems for SMEs and individuals across the continent.
          </p>
          
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="bg-primary text-background px-8 py-4 rounded-xl font-black text-lg flex items-center justify-center space-x-2 transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(2,227,144,0.3)] hover:shadow-[0_0_30px_rgba(2,227,144,0.5)]">
              <span>Launch App</span>
              <ArrowRight size={20} />
            </button>
            <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all hover:bg-white/20">
              Whitepaper
            </button>
          </div>

          <div className="mt-12 flex items-center space-x-8 text-text-secondary">
            <div className="flex items-center space-x-2">
              <Shield size={18} className="text-primary" />
              <span className="text-sm font-medium">Secure</span>
            </div>
            <div className="flex items-center space-x-2">
              <Globe size={18} className="text-primary" />
              <span className="text-sm font-medium">Borderless</span>
            </div>
            <div className="flex items-center space-x-2">
              <Smartphone size={18} className="text-primary" />
              <span className="text-sm font-medium">Mobile-First</span>
            </div>
          </div>

          {/* Social Proof Ticker */}
          <div className="mt-12 p-4 bg-surface/50 border border-border rounded-2xl overflow-hidden max-w-md">
            <div className="flex items-center gap-2 mb-3 text-xs font-bold text-primary uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Live Ecosystem Activity
            </div>
            <div className="space-y-2">
              {[ 
                { addr: "0x7a...f2e", action: "Staked 5,000 CAFR", time: "2m ago" },
                { addr: "0x2b...1a8", action: "Bought 1GB Data", time: "5m ago" },
                { addr: "0x9d...c44", action: "Verified Business", time: "12m ago" }
              ].map((tx, i) => (
                <div key={i} className="flex justify-between text-xs">
                  <span className="text-white font-mono">{tx.addr}</span>
                  <span className="text-text-secondary">{tx.action}</span>
                  <span className="text-primary/60">{tx.time}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 bg-surface border border-border rounded-3xl p-8 shadow-2xl overflow-hidden group">
            <div className="absolute top-0 right-0 p-8">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center text-primary blur-sm group-hover:blur-0 transition-all duration-500">
                <Shield size={32} />
              </div>
            </div>
            
            <div className="mb-8">
              <div className="text-text-secondary text-sm mb-2">Total Supply</div>
              <div className="text-3xl font-bold text-white">1,000,000,000,000 CAFR</div>
            </div>

            <div className="space-y-6">
              {[
                { label: "Staking Rewards", value: "2%", color: "bg-primary" },
                { label: "Liquidity Pool", value: "2%", color: "bg-secondary" },
                { label: "Burn Mechanics", value: "1%", color: "bg-red-500" },
              ].map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-text-secondary">{item.label}</span>
                    <span className="text-white font-bold">{item.value}</span>
                  </div>
                  <div className="w-full h-2 bg-background rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                      className={`h-full ${item.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-border flex items-center justify-between">
              <div>
                <div className="text-text-secondary text-xs mb-1">Target Markets</div>
                <div className="flex -space-x-2">
                  {['🇿🇦', '🇳🇬', '🇰🇪'].map((flag, i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-background border border-border flex items-center justify-center text-lg shadow-sm">
                      {flag}
                    </div>
                  ))}
                </div>
              </div>
              <div className="text-right">
                <div className="text-text-secondary text-xs mb-1">Status</div>
                <div className="text-primary font-bold">Seed Stage</div>
              </div>
            </div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl -z-10 animate-pulse" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-secondary/20 rounded-full blur-3xl -z-10 animate-pulse" />
        </motion.div>
      </div>
    </section>
  );
};
