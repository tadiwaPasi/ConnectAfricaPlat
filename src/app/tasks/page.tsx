"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Zap, CheckCircle, BarChart, MessageSquare, Database, ArrowRight, Award } from "lucide-react";
import { useAccount } from "wagmi";

const availableTasks = [
  { id: 1, title: "SME Guidance Feedback", reward: "250 CAFR", type: "Feedback", icon: <MessageSquare size={18} className="text-blue-400" /> },
  { id: 2, title: "Dataset Labeling: Retail", reward: "500 CAFR", type: "Data Contribution", icon: <Database size={18} className="text-purple-400" /> },
  { id: 3, title: "Verify Chatbot Insight", reward: "150 CAFR", type: "Verification", icon: <CheckCircle size={18} className="text-green-400" /> },
  { id: 4, title: "Market Trend Analysis", reward: "1,000 CAFR", type: "Training Task", icon: <BarChart size={18} className="text-yellow-400" /> },
];

export default function TasksPage() {
  const { isConnected } = useAccount();
  const [activeTab, setActiveTab] = useState("available");

  return (
    <div className="flex-1 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-32 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <div>
              <h1 className="text-4xl font-bold mb-4">AI Engagement Rewards</h1>
              <p className="text-text-secondary">Contribute to the Connect Africa AI and earn rewards in CAFR tokens.</p>
            </div>
            
            <div className="bg-primary/10 border border-primary/20 px-6 py-4 rounded-2xl flex items-center gap-4">
               <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-background">
                 <Zap size={24} />
               </div>
               <div>
                 <div className="text-xs text-primary font-bold uppercase tracking-wider">Total Earned</div>
                 <div className="text-2xl font-bold text-white">0.00 CAFR</div>
               </div>
            </div>
          </div>

          <div className="flex gap-4 mb-8 p-1 bg-surface border border-border rounded-xl w-fit">
            <button 
              onClick={() => setActiveTab("available")}
              className={`px-6 py-2 rounded-lg font-bold text-sm transition-all ${activeTab === 'available' ? 'bg-background text-primary' : 'text-text-secondary hover:text-white'}`}
            >
              Available Tasks
            </button>
            <button 
              onClick={() => setActiveTab("history")}
              className={`px-6 py-2 rounded-lg font-bold text-sm transition-all ${activeTab === 'history' ? 'bg-background text-primary' : 'text-text-secondary hover:text-white'}`}
            >
              Task History
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {activeTab === "available" ? (
                availableTasks.map((task) => (
                  <div key={task.id} className="bg-surface border border-border p-6 rounded-3xl hover:border-primary/30 transition-all group">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-background border border-border rounded-xl flex items-center justify-center">
                          {task.icon}
                        </div>
                        <div>
                          <h3 className="font-bold text-white group-hover:text-primary transition-colors">{task.title}</h3>
                          <span className="text-xs text-text-secondary font-medium uppercase">{task.type}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
                        <div className="text-right">
                          <div className="text-primary font-bold">{task.reward}</div>
                          <div className="text-[10px] text-text-secondary uppercase">Estimated Time: 5m</div>
                        </div>
                        <button className="bg-background border border-border px-4 py-2 rounded-lg text-sm font-bold hover:bg-border transition-colors">
                          Start Task
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="bg-surface border border-border border-dashed rounded-3xl p-12 text-center">
                  <Award size={48} className="mx-auto text-text-secondary mb-4 opacity-20" />
                  <h3 className="text-xl font-bold mb-2">No Completed Tasks</h3>
                  <p className="text-text-secondary">Start engaging with our AI engine to earn CAFR rewards.</p>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="bg-surface border border-border p-8 rounded-[32px] overflow-hidden relative">
                <div className="absolute top-0 right-0 p-4">
                  <BarChart size={80} className="text-primary opacity-5" />
                </div>
                <h3 className="text-xl font-bold mb-6">Leaderboard</h3>
                <div className="space-y-4">
                  {[
                    { rank: 1, user: "0x1a...3b2", points: "45,000" },
                    { rank: 2, user: "0x5c...e81", points: "38,200" },
                    { rank: 3, user: "0x9d...f04", points: "32,150" },
                  ].map((entry) => (
                    <div key={entry.rank} className="flex items-center justify-between p-3 bg-background border border-border rounded-xl">
                      <div className="flex items-center gap-3">
                        <span className={`w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold ${entry.rank === 1 ? 'bg-yellow-400/20 text-yellow-400' : 'bg-surface text-text-secondary'}`}>
                          {entry.rank}
                        </span>
                        <span className="text-sm font-mono text-white">{entry.user}</span>
                      </div>
                      <span className="text-xs font-bold text-primary">{entry.points} CAFR</span>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-8 py-3 bg-background border border-border text-white text-sm font-bold rounded-xl hover:bg-border transition-all">
                  View Full Rankings
                </button>
              </div>

              <div className="bg-gradient-to-br from-secondary/20 to-primary/20 p-8 rounded-[32px]">
                <h3 className="font-bold text-white mb-4">Why contribute?</h3>
                <p className="text-sm text-white/70 leading-relaxed mb-6">
                  By participating in training tasks, you help us build a more accurate financial engine specifically optimized for African markets.
                </p>
                <div className="flex items-center gap-2 text-primary font-bold text-sm cursor-pointer hover:gap-3 transition-all">
                  Learn about our AI <ArrowRight size={16} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
