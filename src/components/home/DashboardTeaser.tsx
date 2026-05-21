"use client";

import React from "react";
import { motion } from "framer-motion";
import { Landmark, Coins, Zap, ArrowRight } from "lucide-react";
import Link from "next/link";

const dashboards = [
  {
    title: "Staking",
    description: "Earn up to 40% APY on your CAFR holdings.",
    icon: <Coins className="text-primary" />,
    href: "/staking",
    color: "from-primary/20 to-transparent"
  },
  {
    title: "Microfinance",
    description: "Get instant loans using CAFR as collateral.",
    icon: <Landmark className="text-secondary" />,
    href: "/loans",
    color: "from-secondary/20 to-transparent"
  },
  {
    title: "AI Rewards",
    description: "Complete tasks and earn CAFR rewards.",
    icon: <Zap className="text-yellow-400" />,
    href: "/tasks",
    color: "from-yellow-400/20 to-transparent"
  }
];

export const DashboardTeaser = () => {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-6">Interactive Ecosystem</h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Experience the full power of Connect Africa through our dedicated utility dashboards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {dashboards.map((db, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <Link 
                href={db.href}
                className={`block h-full bg-surface border border-border p-8 rounded-[40px] hover:border-primary/50 transition-all group relative overflow-hidden`}
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${db.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <div className="w-14 h-14 bg-background border border-border rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  {db.icon}
                </div>
                
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  {db.title}
                  <ArrowRight size={20} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </h3>
                
                <p className="text-text-secondary leading-relaxed">
                  {db.description}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
