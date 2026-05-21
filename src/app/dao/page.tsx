import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Vote, Users, FileText, ChevronRight, Gavel } from "lucide-react";

export default function DAO() {
  return (
    <div className="flex-1 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-32 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">DAO Governance</h1>
            <p className="text-text-secondary max-w-2xl mx-auto text-lg">
              Connect Africa is built for the community. Participate in key decisions through our decentralized governance protocol.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {[
              { icon: <Vote />, title: "Voting Dashboard", desc: "View and vote on active proposals that shape the ecosystem." },
              { icon: <FileText />, title: "Submit Proposal", desc: "CAFR holders with sufficient staking can propose new initiatives." },
              { icon: <Users />, title: "Community Forum", desc: "Discuss and debate future changes before they go to vote." },
            ].map((card, i) => (
              <div key={i} className="bg-surface border border-border p-8 rounded-3xl hover:border-primary/50 transition-all">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                  {card.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{card.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-6">{card.desc}</p>
                <button className="flex items-center gap-2 text-primary text-sm font-bold">
                  Enter Dashboard <ChevronRight size={16} />
                </button>
              </div>
            ))}
          </div>

          <div className="bg-surface border border-border rounded-[40px] p-8 md:p-12 overflow-hidden relative">
            <div className="absolute -right-20 -top-20 w-80 h-80 bg-primary/5 blur-[100px] rounded-full" />
            
            <div className="flex flex-col lg:flex-row gap-12 items-center">
              <div className="flex-1 relative z-10">
                <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                  <Gavel className="text-primary" />
                  Governance Rules
                </h2>
                <div className="space-y-6">
                  {[
                    { title: "Proposal Threshold", desc: "Hold at least 100,000,000 CAFR to submit a new proposal." },
                    { title: "Voting Period", desc: "Every proposal stays active for 7 days for community voting." },
                    { title: "Quorum", desc: "At least 5% of the total circulating supply must vote for a decision." },
                    { title: "Execution", desc: "Passed proposals are executed automatically after a short timelock." },
                  ].map((step, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-background border border-border flex items-center justify-center text-primary font-bold text-sm shrink-0">
                        {i + 1}
                      </div>
                      <div>
                        <h4 className="font-bold text-white mb-1">{step.title}</h4>
                        <p className="text-text-secondary text-sm">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex-1 w-full relative z-10">
                 <div className="bg-background border border-border rounded-3xl p-6 shadow-2xl">
                    <div className="flex justify-between items-center mb-8 pb-4 border-b border-border">
                       <h3 className="font-bold text-white">Recent Proposal</h3>
                       <span className="text-xs font-bold px-2 py-1 bg-primary/20 text-primary rounded uppercase">Active</span>
                    </div>
                    <div className="mb-6">
                       <h4 className="text-lg font-bold text-white mb-2">Expansion to East African Markets</h4>
                       <p className="text-text-secondary text-sm">Proposal to allocate 10M CAFR for onboarding SMEs in Kenya and Rwanda.</p>
                    </div>
                    <div className="space-y-4 mb-8">
                       <div>
                          <div className="flex justify-between text-xs mb-2">
                             <span className="text-white font-bold">Yes</span>
                             <span className="text-text-secondary">82% (45M CAFR)</span>
                          </div>
                          <div className="w-full h-2 bg-surface rounded-full overflow-hidden">
                             <div className="h-full bg-primary" style={{ width: '82%' }} />
                          </div>
                       </div>
                       <div>
                          <div className="flex justify-between text-xs mb-2">
                             <span className="text-white font-bold">No</span>
                             <span className="text-text-secondary">18% (10M CAFR)</span>
                          </div>
                          <div className="w-full h-2 bg-surface rounded-full overflow-hidden">
                             <div className="h-full bg-red-500" style={{ width: '18%' }} />
                          </div>
                       </div>
                    </div>
                    <button className="w-full py-3 bg-primary text-background font-bold rounded-xl hover:scale-105 transition-transform">
                       Connect Wallet to Vote
                    </button>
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
