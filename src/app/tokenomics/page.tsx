import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Coins, Flame, Percent, Wallet, BarChart3, Lock, ShieldCheck, Zap } from "lucide-react";

export default function Tokenomics() {
  return (
    <div className="flex-1 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-32 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Tokenomics</h1>
            <p className="text-text-secondary max-w-2xl mx-auto text-lg">
              Detailed breakdown of the CAFR token distribution, tax structure, and economic sustainability model.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <div className="bg-surface border border-border p-8 rounded-3xl">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                <Coins size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Total Supply</h3>
              <p className="text-3xl font-bold text-white mb-4">1,000,000,000,000</p>
              <p className="text-text-secondary text-sm">Fixed supply of 1 Trillion CAFR tokens on Binance Smart Chain (BEP-20).</p>
            </div>

            <div className="bg-surface border border-border p-8 rounded-3xl">
              <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary mb-6">
                <Percent size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Transaction Tax</h3>
              <p className="text-3xl font-bold text-white mb-4">5%</p>
              <p className="text-text-secondary text-sm">Every transfer incurs a 5% tax to support the ecosystem sustainability.</p>
            </div>

            <div className="bg-surface border border-border p-8 rounded-3xl">
              <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center text-red-500 mb-6">
                <Flame size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Burn Rate</h3>
              <p className="text-3xl font-bold text-white mb-4">1%</p>
              <p className="text-text-secondary text-sm">1% of every transaction is permanently removed from circulation.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            <div className="bg-surface border border-border rounded-[40px] p-8 md:p-12 relative overflow-hidden group">
              <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-primary/5 blur-[80px] rounded-full group-hover:bg-primary/10 transition-all duration-500" />
              <h2 className="text-3xl font-bold mb-10 flex items-center gap-3 relative z-10">
                <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center text-primary">
                  <BarChart3 size={24} />
                </div>
                Token Allocation
              </h2>
              <div className="space-y-8 relative z-10">
                {[
                  { label: "Community & Rewards", value: "40%", color: "bg-primary" },
                  { label: "Ecosystem Growth", value: "25%", color: "bg-[#0095FF]" },
                  { label: "Team & Advisory", value: "15%", color: "bg-white/20" },
                  { label: "Liquidity Pool", value: "12%", color: "bg-[#FFD700]" },
                  { label: "Strategic Partners", value: "8%", color: "bg-red-500" },
                ].map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-end mb-3">
                      <span className="font-bold text-white/80">{item.label}</span>
                      <span className="text-white font-black text-lg">{item.value}</span>
                    </div>
                    <div className="w-full h-4 bg-background rounded-full overflow-hidden border border-border p-1">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: item.value }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: i * 0.1 }}
                        className={`h-full rounded-full ${item.color} shadow-[0_0_10px_rgba(2,227,144,0.3)]`} 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-surface border border-border rounded-3xl p-8 md:p-12">
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <ShieldCheck className="text-secondary" />
                Security & Stability
              </h2>
              <div className="grid grid-cols-1 gap-6">
                <div className="flex items-start gap-4">
                  <div className="mt-1 w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center text-secondary flex-shrink-0">
                    <Lock size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">Liquidity Lock</h4>
                    <p className="text-sm text-text-secondary">Initial liquidity is locked for 24 months to ensure community safety.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1 w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center text-primary flex-shrink-0">
                    <Zap size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">Anti-Whale Mechanics</h4>
                    <p className="text-sm text-text-secondary">Max transaction limit of 0.1% and max wallet cap of 1% of total supply.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1 w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center text-green-400 flex-shrink-0">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">Audited Contracts</h4>
                    <p className="text-sm text-text-secondary">Smart contracts undergo rigorous security audits before deployment.</p>
                  </div>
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
