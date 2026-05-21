import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Code, BookOpen, Terminal, Github, ExternalLink, Cpu, ShieldCheck, Zap } from "lucide-react";

const resources = [
  {
    title: "API Documentation",
    desc: "Connect to our FastAPI backend for AI SME guidance, reward tracking, and user analytics.",
    icon: <BookOpen />,
    link: "#",
    badge: "Swagger/ReDoc"
  },
  {
    title: "Smart Contracts",
    desc: "1 Trillion CAFR supply, 5% tax, staking, microloans, and DAO governance contracts.",
    icon: <Code />,
    link: "#",
    badge: "Verified"
  },
  {
    title: "SDKs & Libraries",
    desc: "Ready-to-use libraries for JavaScript, Python, and Flutter to accelerate your development.",
    icon: <Terminal />,
    link: "#",
    badge: "Coming Soon"
  },
];

const contracts = [
  { name: "CAFRToken", desc: "BEP-20 with 5% tax and anti-whale" },
  { name: "CAFRStaking", desc: "Multi-pool rewards up to 40% APY" },
  { name: "CAFRMikroloan", desc: "SME collateral-backed loans" },
  { name: "CAFRBusinessNFT", desc: "On-chain KYC & verification" },
  { name: "CAFRDAO", desc: "Governance & proposal system" }
];

export default function DevHub() {
  return (
    <div className="flex-1 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-32 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 items-center mb-24">
            <div className="flex-1">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold mb-6 uppercase tracking-wider">
                <Cpu size={14} />
                <span>Build the Future</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">Developer Hub</h1>
              <p className="text-text-secondary text-lg mb-8 leading-relaxed max-w-xl">
                Access the full suite of Connect Africa protocols. From AI-driven business insights to decentralized lending and token utility.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-primary text-background px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:scale-105 transition-transform">
                  API Documentation <ExternalLink size={18} />
                </button>
                <button className="bg-surface border border-border text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-border transition-all">
                  <Github size={18} /> Github Repos
                </button>
              </div>
            </div>
            <div className="flex-1 w-full max-w-xl">
              <div className="bg-surface border border-border rounded-3xl p-6 font-mono text-sm shadow-2xl relative overflow-hidden group">
                 <div className="flex items-center gap-2 mb-4 border-b border-border pb-4">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <span className="ml-4 text-text-secondary opacity-50">cafr-integration.js</span>
                 </div>
                 <pre className="text-primary overflow-x-auto p-2">
                    <code>{`// Connect to CAFR API
const response = await fetch('https://api.cafr.africa/v1/chatbot', {
  method: 'POST',
  body: JSON.stringify({ query: 'SME loan requirements' })
});

// Interact with Smart Contract
const staking = new ethers.Contract(STAKING_ADDR, ABI, signer);
await staking.stake(amount, poolId);`}</code>
                 </pre>
                 <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
            {resources.map((item, i) => (
              <div key={i} className="bg-surface border border-border p-8 rounded-3xl group hover:border-primary transition-all relative overflow-hidden">
                <div className="absolute top-4 right-4 text-[10px] font-bold px-2 py-1 bg-background border border-border rounded-full text-text-secondary">
                  {item.badge}
                </div>
                <div className="w-12 h-12 bg-background border border-border rounded-xl flex items-center justify-center text-text-secondary group-hover:text-primary transition-colors mb-6">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-8">{item.desc}</p>
                <button className="text-primary font-bold text-sm flex items-center gap-2">
                  Read docs <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>

          <div className="bg-surface border border-border rounded-[40px] p-8 md:p-12 relative overflow-hidden">
             <div className="flex flex-col lg:flex-row gap-12">
                <div className="flex-1">
                   <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                      <ShieldCheck className="text-primary" />
                      Core Protocol Contracts
                   </h2>
                   <div className="space-y-4">
                      {contracts.map((contract, i) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-background border border-border rounded-2xl group hover:border-primary/30 transition-colors">
                           <div>
                              <div className="font-bold text-white group-hover:text-primary transition-colors">{contract.name}.sol</div>
                              <div className="text-xs text-text-secondary">{contract.desc}</div>
                           </div>
                           <button className="text-text-secondary hover:text-white transition-colors">
                              <ExternalLink size={16} />
                           </button>
                        </div>
                      ))}
                   </div>
                </div>
                <div className="flex-1 lg:border-l lg:border-border lg:pl-12">
                   <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                      <Zap className="text-secondary" />
                      Backend Endpoints
                   </h2>
                   <div className="space-y-6">
                      {[
                        { method: "POST", path: "/api/v1/chatbot/query", desc: "Submit query to AI SME guide" },
                        { method: "GET", path: "/api/v1/analytics/stats", desc: "Get platform-wide metrics" },
                        { method: "POST", path: "/api/v1/tasks/submit", desc: "Submit completed AI task" },
                        { method: "GET", path: "/api/v1/marketing/referrals", desc: "Get user referral link" }
                      ].map((api, i) => (
                        <div key={i} className="flex gap-4 items-start">
                           <span className={`text-[10px] font-bold px-2 py-1 rounded w-12 text-center ${api.method === 'POST' ? 'bg-secondary/20 text-secondary' : 'bg-primary/20 text-primary'}`}>
                              {api.method}
                           </span>
                           <div>
                              <div className="text-sm font-mono text-white">{api.path}</div>
                              <div className="text-xs text-text-secondary mt-1">{api.desc}</div>
                           </div>
                        </div>
                      ))}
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

function ChevronRight(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  )
}
