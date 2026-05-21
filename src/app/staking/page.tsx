"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Wallet, TrendingUp, Clock, ShieldCheck, ArrowUpRight, Coins } from "lucide-react";
import { useAccount } from "wagmi";
import { cn } from "@/lib/utils";

const pools = [
  { id: 1, name: "Flexible", apy: "5%", lock: "None", icon: <TrendingUp className="text-primary" /> },
  { id: 2, name: "30-Day", apy: "10%", lock: "30 Days", icon: <Clock className="text-primary" /> },
  { id: 3, name: "90-Day", apy: "15%", lock: "90 Days", icon: <Clock className="text-primary" /> },
  { id: 4, name: "180-Day", apy: "25%", lock: "180 Days", icon: <Clock className="text-primary" /> },
  { id: 5, name: "1-Year", apy: "40%", lock: "365 Days", icon: <ShieldCheck className="text-primary" /> },
];

export default function StakingPage() {
  const { isConnected, address } = useAccount();
  const [selectedPool, setSelectedPool] = useState(pools[0]);
  const [stakeAmount, setStakeAmount] = useState("");

  return (
    <div className="flex-1 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-32 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-4">Staking Dashboard</h1>
            <p className="text-text-secondary">Stake your CAFR tokens to earn rewards and support the ecosystem.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Stats Sidebar */}
            <div className="space-y-6">
              <div className="bg-surface border border-border p-6 rounded-3xl">
                <div className="text-text-secondary text-sm mb-1">Your Staked Balance</div>
                <div className="text-3xl font-bold text-white flex items-center gap-2">
                  0.00 <span className="text-primary text-sm font-bold">CAFR</span>
                </div>
              </div>
              <div className="bg-surface border border-border p-6 rounded-3xl">
                <div className="text-text-secondary text-sm mb-1">Rewards Earned</div>
                <div className="text-3xl font-bold text-white flex items-center gap-2">
                  0.00 <span className="text-primary text-sm font-bold">CAFR</span>
                </div>
                <button className="w-full mt-4 py-3 bg-primary text-background font-bold rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed" disabled={!isConnected}>
                  Claim Rewards
                </button>
              </div>
              <div className="bg-primary/10 border border-primary/20 p-6 rounded-3xl">
                <h3 className="font-bold text-primary mb-2 flex items-center gap-2">
                  <ArrowUpRight size={18} />
                  Top Yield
                </h3>
                <p className="text-sm text-white/80">
                  Earn up to <span className="text-primary font-bold text-lg">40% APY</span> by locking your tokens for 1 year.
                </p>
              </div>
            </div>

            {/* Main Interaction Area */}
            <div className="lg:col-span-2 space-y-8">
              {/* Pool Selection */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {pools.map((pool) => (
                  <button
                    key={pool.id}
                    onClick={() => setSelectedPool(pool)}
                    className={cn(
                      "p-6 rounded-3xl border text-left transition-all",
                      selectedPool.id === pool.id
                        ? "bg-surface border-primary shadow-lg shadow-primary/10"
                        : "bg-surface border-border hover:border-primary/50"
                    )}
                  >
                    <div className="mb-4 w-10 h-10 bg-background border border-border rounded-xl flex items-center justify-center">
                      {pool.icon}
                    </div>
                    <div className="font-bold text-white mb-1">{pool.name}</div>
                    <div className="text-primary font-bold text-xl">{pool.apy}</div>
                    <div className="text-text-secondary text-xs mt-2 uppercase tracking-wider">Lock: {pool.lock}</div>
                  </button>
                ))}
              </div>

              {/* Stake Form */}
              <div className="bg-surface border border-border p-8 rounded-[40px]">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-bold">Stake CAFR</h2>
                  <div className="text-sm text-text-secondary">
                    Pool: <span className="text-white font-bold">{selectedPool.name} ({selectedPool.apy} APY)</span>
                  </div>
                </div>

                {!isConnected ? (
                  <div className="text-center py-12 border-2 border-dashed border-border rounded-3xl">
                    <Wallet size={48} className="mx-auto text-text-secondary mb-4 opacity-20" />
                    <p className="text-text-secondary mb-6">Connect your wallet to start staking</p>
                    <button className="bg-primary text-background px-8 py-3 rounded-xl font-bold hover:scale-105 transition-transform">
                      Connect Wallet
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <label className="text-text-secondary">Amount to Stake</label>
                        <span className="text-text-secondary">Balance: 1,250.00 CAFR</span>
                      </div>
                      <div className="relative">
                        <input
                          type="number"
                          placeholder="0.00"
                          value={stakeAmount}
                          onChange={(e) => setStakeAmount(e.target.value)}
                          className="w-full bg-background border border-border px-6 py-4 rounded-2xl text-white text-xl font-bold focus:outline-none focus:border-primary transition-colors"
                        />
                        <button className="absolute right-4 top-1/2 -translate-y-1/2 bg-primary/20 text-primary px-3 py-1 rounded-lg text-xs font-bold hover:bg-primary/30">
                          MAX
                        </button>
                      </div>
                    </div>

                    <div className="bg-background border border-border p-6 rounded-2xl space-y-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-text-secondary">Lock Period</span>
                        <span className="text-white font-medium">{selectedPool.lock}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-text-secondary">Est. Monthly Rewards</span>
                        <span className="text-primary font-bold">0.00 CAFR</span>
                      </div>
                    </div>

                    <button className="w-full py-4 bg-primary text-background font-bold text-lg rounded-2xl hover:opacity-90 transition-opacity shadow-lg shadow-primary/20">
                      Stake Tokens
                    </button>
                    
                    <p className="text-xs text-center text-text-secondary">
                      By staking, you agree to the lock period. Early withdrawal may result in a penalty.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
