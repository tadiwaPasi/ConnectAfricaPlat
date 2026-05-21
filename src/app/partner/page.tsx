import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Image from "next/image";
import { Handshake, Globe, Smartphone, TrendingUp, ArrowUpRight } from "lucide-react";

const partnerTypes = [
  {
    title: "Telecom Partners",
    desc: "Enabling seamless airtime and data swaps for millions of users.",
    icon: <Smartphone />,
    partners: ["MTN", "Vodacom", "Safaricom", "Airtel"]
  },
  {
    title: "Financial Institutions",
    desc: "Bridging the gap between traditional finance and DeFi.",
    icon: <Globe />,
    partners: ["Remitly", "WorldRemit", "Flutterwave", "Paystack"]
  },
  {
    title: "SME Organizations",
    desc: "Empowering local businesses with decentralized credit.",
    icon: <TrendingUp />,
    partners: ["SMEDAN", "SEDA", "KNCCI"]
  }
];

export default function Partner() {
  return (
    <div className="flex-1 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-32 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 items-center mb-24">
            <div className="flex-1">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-bold mb-6 uppercase tracking-wider">
                <Handshake size={14} />
                <span>Strategic Partnerships</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">Growing Together</h1>
              <p className="text-text-secondary text-lg mb-8 leading-relaxed max-w-xl">
                Connect Africa collaborates with leading organizations to build a more inclusive digital economy. Our partners are the backbone of our utility ecosystem.
              </p>
              <button className="bg-secondary text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:scale-105 transition-transform shadow-lg shadow-secondary/20">
                Become a Partner <ArrowUpRight size={20} />
              </button>
            </div>
            
            <div className="flex-1 grid grid-cols-2 gap-4">
               {[1, 2, 3, 4].map((i) => (
                 <div key={i} className="aspect-square bg-surface border border-border rounded-3xl flex items-center justify-center grayscale hover:grayscale-0 transition-all cursor-pointer p-8">
                    <div className="w-full h-full relative">
                      <Image 
                        src={`/brand_asset${i}.png`} 
                        alt={`Partner ${i}`} 
                        fill
                        className="object-contain"
                      />
                    </div>
                 </div>
               ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
            {partnerTypes.map((type, i) => (
              <div key={i} className="bg-surface border border-border p-10 rounded-[40px]">
                <div className="w-14 h-14 bg-background border border-border rounded-2xl flex items-center justify-center text-secondary mb-8">
                  {type.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{type.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-8">{type.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {type.partners.map((p, idx) => (
                    <span key={idx} className="px-3 py-1 bg-background border border-border rounded-full text-xs font-medium text-white">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-[40px] p-8 md:p-16 text-center">
             <h2 className="text-3xl md:text-4xl font-bold mb-6">Interested in Integrating CAFR?</h2>
             <p className="text-white/80 max-w-2xl mx-auto mb-10">
                Join our network of partners and start offering blockchain-powered utility to your customers across Africa.
             </p>
             <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button className="px-8 py-4 bg-white text-background font-bold rounded-xl hover:scale-105 transition-transform">
                   Inquiry for Business
                </button>
                <button className="px-8 py-4 bg-surface border border-white/20 text-white font-bold rounded-xl hover:bg-white/10 transition-all">
                   Contact Support
                </button>
             </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
