import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CheckCircle2, Circle, Clock } from "lucide-react";

const phases = [
  {
    title: "Phase 1: Foundation",
    status: "completed",
    items: [
      "Token creation on BSC (CAFR)",
      "Smart contract audits",
      "Whitepaper release",
      "Community building (Telegram/Discord)",
      "Brand identity design"
    ]
  },
  {
    title: "Phase 2: Launch & Integration",
    status: "current",
    items: [
      "CAFR fair launch",
      "PancakeSwap listing",
      "Initial exchange listings",
      "SME partner onboarding",
      "Wallet integration development"
    ]
  },
  {
    title: "Phase 3: Utility Rollout",
    status: "upcoming",
    items: [
      "Mobile data marketplace alpha",
      "NFT business verification beta",
      "AI engagement engine launch",
      "Cross-border transfer pilot",
      "South Africa & Nigeria market entry"
    ]
  },
  {
    title: "Phase 4: Scaling & Governance",
    status: "upcoming",
    items: [
      "SME Microfinance protocol launch",
      "DAO governance portal live",
      "Kenya market expansion",
      "Strategic telecom partnerships",
      "Global exchange Tier-1 listings"
    ]
  }
];

export default function Roadmap() {
  return (
    <div className="flex-1 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-32 pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Roadmap</h1>
            <p className="text-text-secondary max-w-2xl mx-auto text-lg">
              Our journey towards building a more connected and financially inclusive Africa.
            </p>
          </div>

          <div className="relative border-l-2 border-border ml-4 md:ml-0 space-y-16 py-8">
            {phases.map((phase, i) => (
              <div key={i} className="relative pl-12">
                {/* Timeline dot */}
                <div className={`absolute -left-[11px] top-0 w-5 h-5 rounded-full flex items-center justify-center ${
                  phase.status === 'completed' ? 'bg-primary' : 
                  phase.status === 'current' ? 'bg-secondary ring-4 ring-secondary/20' : 
                  'bg-surface border-2 border-border'
                }`}>
                  {phase.status === 'completed' && <CheckCircle2 size={12} className="text-background" />}
                  {phase.status === 'current' && <Clock size={12} className="text-background" />}
                </div>

                <div className="bg-surface border border-border rounded-3xl p-8 shadow-xl">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <h3 className="text-2xl font-bold text-white">{phase.title}</h3>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider w-fit ${
                      phase.status === 'completed' ? 'bg-primary/20 text-primary' : 
                      phase.status === 'current' ? 'bg-secondary/20 text-secondary' : 
                      'bg-border text-text-secondary'
                    }`}>
                      {phase.status}
                    </span>
                  </div>
                  
                  <ul className="space-y-4">
                    {phase.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        {phase.status === 'completed' ? (
                          <CheckCircle2 size={18} className="text-primary mt-1 flex-shrink-0" />
                        ) : (
                          <Circle size={18} className="text-border mt-1 flex-shrink-0" />
                        )}
                        <span className={phase.status === 'completed' ? 'text-text-secondary line-through opacity-60' : 'text-white font-medium'}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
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
