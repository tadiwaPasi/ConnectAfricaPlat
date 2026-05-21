"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Calculator, Landmark, ShieldCheck, History, Info, ArrowRight } from "lucide-react";
import { useAccount } from "wagmi";

export default function LoansPage() {
  const { isConnected } = useAccount();
  const [collateral, setCollateral] = useState("");
  const LTV = 0.3; // 30% LTV from contract
  const borrowable = collateral ? parseFloat(collateral) * LTV : 0;

  return (
    <div className="flex-1 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-32 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-4">SME Microfinance</h1>
            <p className="text-text-secondary">Access decentralized credit by leveraging your CAFR holdings as collateral.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Calculator Section */}
            <div className="space-y-8">
              <div className="bg-surface border border-border p-8 rounded-[40px]">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <Calculator className="text-primary" />
                  Loan Calculator
                </h2>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm text-text-secondary mb-2 font-medium">Collateral Amount (CAFR)</label>
                    <div className="relative">
                      <input
                        type="number"
                        placeholder="Enter amount to stake"
                        value={collateral}
                        onChange={(e) => setCollateral(e.target.value)}
                        className="w-full bg-background border border-border px-6 py-4 rounded-2xl text-white text-xl font-bold focus:outline-none focus:border-primary transition-colors"
                      />
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary font-bold">CAFR</div>
                    </div>
                  </div>

                  <div className="bg-background border border-border p-6 rounded-3xl space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-text-secondary flex items-center gap-2">
                        Loan-to-Value (LTV)
                        <Info size={14} className="opacity-40" />
                      </span>
                      <span className="text-white font-bold">30%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-text-secondary">Maximum Borrowable</span>
                      <span className="text-primary font-bold text-2xl">{borrowable.toLocaleString()} <span className="text-xs">CAFR</span></span>
                    </div>
                    <div className="pt-4 border-t border-border flex justify-between items-center">
                      <span className="text-text-secondary">Estimated Interest</span>
                      <span className="text-white">12% APR</span>
                    </div>
                  </div>

                  <button className="w-full py-4 bg-primary text-background font-bold text-lg rounded-2xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                    Apply for Microloan
                    <ArrowRight size={20} />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-surface border border-border p-6 rounded-3xl">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-4">
                    <ShieldCheck size={20} />
                  </div>
                  <h4 className="font-bold text-white mb-2 text-sm">Secure Collateral</h4>
                  <p className="text-xs text-text-secondary leading-relaxed">Your CAFR remains in a secure smart contract until the loan is repaid.</p>
                </div>
                <div className="bg-surface border border-border p-6 rounded-3xl">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-4">
                    <Landmark size={20} />
                  </div>
                  <h4 className="font-bold text-white mb-2 text-sm">Instant Approval</h4>
                  <p className="text-xs text-text-secondary leading-relaxed">Eligibility is determined algorithmically based on your collateral.</p>
                </div>
              </div>
            </div>

            {/* Status Section */}
            <div className="space-y-8">
              <div className="bg-surface border border-border p-8 rounded-[40px] h-full min-h-[400px] flex flex-col">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <History className="text-primary" />
                  Your Loans
                </h2>
                
                {!isConnected ? (
                  <div className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-border rounded-3xl p-8">
                    <Landmark size={48} className="text-text-secondary mb-4 opacity-20" />
                    <p className="text-text-secondary text-center">Connect your wallet to view active loans and repayment schedules.</p>
                  </div>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
                    <div className="w-20 h-20 bg-background border border-border rounded-full flex items-center justify-center mb-6">
                      <Landmark size={32} className="text-text-secondary opacity-20" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">No Active Loans</h3>
                    <p className="text-text-secondary text-sm">You haven't applied for any microloans yet.</p>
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
