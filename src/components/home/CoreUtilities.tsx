"use client";

import React from "react";
import { motion } from "framer-motion";
import { Smartphone, TrendingUp, Zap, Hexagon, Globe, ShieldCheck } from "lucide-react";

const utilities = [
  {
    title: "Mobile Data Rewards",
    description: "Swap CAFR tokens for airtime and data bundles across major African telecom networks instantly.",
    icon: <Smartphone className="text-primary" size={28} />,
    color: "primary",
  },
  {
    title: "SME Microfinance",
    description: "Stake tokens to qualify for collateral-backed microloans and support small business growth.",
    icon: <TrendingUp className="text-secondary" size={28} />,
    color: "secondary",
  },
  {
    title: "AI Engagement Rewards",
    description: "Earn CAFR for contributing to AI training tasks and providing feedback for our SME guidance engine.",
    icon: <Zap className="text-yellow-400" size={28} />,
    color: "yellow-400",
  },
  {
    title: "Business NFT Verification",
    description: "Establish trust with NFT-based business verification for SMEs and digital workers.",
    icon: <ShieldCheck className="text-primary" size={28} />,
    color: "primary",
  },
  {
    title: "Global Transfers",
    description: "Send and receive CAFR tokens globally with minimal fees and near-instant settlement.",
    icon: <Globe className="text-blue-400" size={28} />,
    color: "blue-400",
  },
];

export const CoreUtilities = () => {
  return (
    <section className="py-24 px-6 bg-background relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-6">Core Ecosystem Utilities</h2>
          <p className="text-text-secondary max-w-2xl mx-auto text-lg font-medium">
            Connect Africa isn't just another token. It's real-world infrastructure built for the African continent.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {utilities.map((util, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-surface border border-border p-8 rounded-[40px] hover:border-primary/50 transition-all group relative overflow-hidden"
            >
              <div className="w-14 h-14 bg-background border border-border rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform relative z-10">
                {util.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 relative z-10">{util.title}</h3>
              <p className="text-text-secondary leading-relaxed mb-6 relative z-10 font-medium">
                {util.description}
              </p>
              <button className="text-primary text-sm font-black flex items-center space-x-1 group/btn relative z-10">
                <span>Learn more</span>
                <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
