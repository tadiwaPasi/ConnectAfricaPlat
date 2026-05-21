"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Smartphone, TrendingUp, Zap, Hexagon, Globe, ArrowRight, Twitter, Linkedin, MessageCircle } from "lucide-react";

const features = [
  {
    id: "mobile-data",
    title: "Mobile Data Rewards",
    description: "Connect Africa enables users to swap CAFR tokens directly for mobile airtime and data. We've partnered with major telecom providers across South Africa, Nigeria, and Kenya to provide instant top-ups.",
    details: [
      "Instant top-ups via app",
      "Support for 20+ carriers",
      "Discounted rates for CAFR users",
      "Referral bonuses in data"
    ],
    icon: <Smartphone className="text-primary" size={32} />,
    image: "📱"
  },
  {
    id: "microfinance",
    title: "SME Microfinance",
    description: "A decentralized lending protocol designed for African SMEs. By staking CAFR tokens as collateral, business owners can access microloans with a 30% Loan-to-Value (LTV) ratio to fund growth.",
    details: [
      "Collateral-backed loans",
      "30% Loan-to-Value (LTV)",
      "Low-interest rates for SMEs",
      "Establish on-chain credit score"
    ],
    icon: <TrendingUp className="text-secondary" size={32} />,
    image: "📈"
  },
  {
    id: "ai-rewards",
    title: "AI Engagement Rewards",
    description: "Users earn CAFR by participating in the ecosystem's AI development. This includes data labeling, feedback on AI responses, and interacting with our business guidance chatbot.",
    details: [
      "Daily engagement tasks",
      "Business insight chatbot",
      "AI training contributions",
      "Weekly reward distributions"
    ],
    icon: <Zap className="text-yellow-400" size={32} />,
    image: "⚡"
  },
  {
    id: "nft-verification",
    title: "Business Verification NFTs",
    description: "SMEs can mint a soul-bound NFT that serves as a digital badge of verification. This build trust with global customers and partners, proving the business's legitimacy.",
    details: [
      "KYB (Know Your Business) process",
      "Immutable on-chain verification",
      "Trust badge for websites",
      "Tiered verification levels"
    ],
    icon: <Hexagon className="text-purple-400" size={32} />,
    image: "🛡️"
  },
  {
    id: "global-transfers",
    title: "Global Transfers",
    description: "Send value across borders instantly and with minimal cost. Connect Africa bypasses traditional banking hurdles, making remittances and cross-border payments accessible to everyone.",
    details: [
      "Instant settlement",
      "Minimal transaction fees",
      "No banking intermediaries",
      "Transparent exchange rates"
    ],
    icon: <Globe className="text-primary" size={32} />,
    image: "🌐"
  }
];

export default function Features() {
  return (
    <div className="flex-1 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-32 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Ecosystem Features</h1>
            <p className="text-text-secondary max-w-2xl mx-auto text-lg">
              Five core utilities designed to bridge the gap between blockchain technology and real-world African infrastructure.
            </p>
          </div>

          <div className="space-y-32">
            {features.map((feature, i) => (
              <div key={feature.id} className={`flex flex-col lg:flex-row items-center gap-16 ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className="flex-1">
                  <div className="w-16 h-16 bg-surface border border-border rounded-2xl flex items-center justify-center mb-8 shadow-xl">
                    {feature.icon}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">{feature.title}</h2>
                  <p className="text-text-secondary text-lg mb-8 leading-relaxed">
                    {feature.description}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                    {feature.details.map((detail, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-white font-medium">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                    <button className="flex items-center gap-2 text-primary font-bold group">
                      Explore {feature.title} 
                      <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                    </button>
                    
                    <div className="flex items-center gap-4 py-2 px-4 bg-surface border border-border rounded-full">
                      <span className="text-xs font-bold text-text-secondary uppercase">Share:</span>
                      <button 
                        onClick={() => window.open(`https://twitter.com/intent/tweet?text=Check out ${feature.title} on Connect Africa!&url=${window.location.href}`, '_blank')}
                        className="text-text-secondary hover:text-[#1DA1F2] transition-colors"
                      >
                        <Twitter size={16} />
                      </button>
                      <button 
                        onClick={() => window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${window.location.href}`, '_blank')}
                        className="text-text-secondary hover:text-[#0077B5] transition-colors"
                      >
                        <Linkedin size={16} />
                      </button>
                      <button 
                        onClick={() => window.open(`https://wa.me/?text=Check out ${feature.title} on Connect Africa! ${window.location.href}`, '_blank')}
                        className="text-text-secondary hover:text-[#25D366] transition-colors"
                      >
                        <MessageCircle size={16} />
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="flex-1 w-full max-w-lg aspect-square bg-surface border border-border rounded-[40px] flex items-center justify-center text-[120px] shadow-2xl relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-[40px]" />
                  <span className="relative z-10">{feature.image}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
