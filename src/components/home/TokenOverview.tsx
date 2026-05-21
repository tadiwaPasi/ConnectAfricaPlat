"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Coins, Flame, Percent, Wallet, BarChart3, Lock } from "lucide-react";

const stats = [
  {
    label: "Total Supply",
    value: "1 Trillion",
    sub: "CAFR",
    icon: <Coins size={24} className="text-primary" />,
  },
  {
    label: "Transaction Tax",
    value: "5%",
    sub: "Redistributed",
    icon: <Percent size={24} className="text-secondary" />,
  },
  {
    label: "Burn Mechanism",
    value: "1%",
    sub: "Deflationary",
    icon: <Flame size={24} className="text-red-500" />,
  },
];

const features = [
  {
    title: "Staking Rewards",
    description: "2% of every transaction is distributed to CAFR holders who stake their tokens.",
    icon: <BarChart3 size={20} className="text-primary" />,
  },
  {
    title: "Liquidity Pool",
    description: "2% of every transaction is added to the liquidity pool to ensure stable trading.",
    icon: <Wallet size={20} className="text-secondary" />,
  },
  {
    title: "Anti-Whale Protection",
    description: "Max transaction limits and wallet caps prevent price manipulation.",
    icon: <Lock size={20} className="text-green-400" />,
  },
];

export const TokenOverview = () => {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[400px] bg-secondary/5 blur-[120px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto">
        <div className="bg-surface border border-border rounded-[40px] p-8 md:p-16 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-8">Tokenomics Designed for <span className="text-primary">Growth</span></h2>
              <p className="text-text-secondary text-lg mb-12 leading-relaxed">
                The CAFR token is the lifeblood of the Connect Africa ecosystem, designed with sustainable mechanics to reward holders and support real-world utility.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
                {stats.map((stat, i) => (
                  <div key={i} className="bg-background border border-border p-6 rounded-3xl">
                    <div className="mb-4">{stat.icon}</div>
                    <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-xs text-text-secondary uppercase tracking-wider">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                {features.map((feature, i) => (
                  <div key={i} className="flex items-start space-x-4 p-4 rounded-2xl hover:bg-background/50 transition-colors">
                    <div className="mt-1 w-8 h-8 rounded-lg bg-background border border-border flex items-center justify-center">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-white">{feature.title}</h4>
                      <p className="text-sm text-text-secondary">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative flex items-center justify-center">
              <motion.div
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="w-64 h-64 md:w-96 md:h-96 rounded-full border-2 border-dashed border-primary/20 relative flex items-center justify-center"
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-surface border border-border rounded-xl flex items-center justify-center">
                   <Percent size={20} className="text-secondary" />
                </div>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-12 h-12 bg-surface border border-border rounded-xl flex items-center justify-center">
                   <Flame size={20} className="text-red-500" />
                </div>
                <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-surface border border-border rounded-xl flex items-center justify-center">
                   <BarChart3 size={20} className="text-primary" />
                </div>
                <div className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-surface border border-border rounded-xl flex items-center justify-center">
                   <Wallet size={20} className="text-secondary" />
                </div>
                
                <div className="w-40 h-40 md:w-64 md:h-64 bg-primary/10 rounded-full border border-primary/30 flex items-center justify-center backdrop-blur-sm shadow-2xl shadow-primary/20 p-8">
                   <div className="w-full h-full relative">
                     <Image 
                       src="/logo_main.png" 
                       alt="Connect Africa Logo" 
                       fill
                       className="object-contain"
                     />
                   </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
