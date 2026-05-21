import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Twitter, Send, Github, MessageSquare, Megaphone, Users2, ExternalLink } from "lucide-react";

const channels = [
  {
    name: "Telegram",
    desc: "Join our official announcement channel and community group.",
    icon: <Send className="text-[#229ED9]" />,
    count: "25k+ Members",
    link: "https://t.me/ConnectAfrica"
  },
  {
    name: "Twitter (X)",
    desc: "Follow us for the latest updates, news, and ecosystem growth.",
    icon: <Twitter className="text-[#1DA1F2]" />,
    count: "40k+ Followers",
    link: "https://twitter.com/ConnectAfrica"
  },
  {
    name: "Discord",
    desc: "Connect with developers, partners, and the core team.",
    icon: <MessageSquare className="text-[#5865F2]" />,
    count: "12k+ Members",
    link: "https://discord.gg/ConnectAfrica"
  }
];

export default function Community() {
  return (
    <div className="flex-1 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-32 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Join the Community</h1>
            <p className="text-text-secondary max-w-2xl mx-auto text-lg">
              Connect Africa is powered by a vibrant global community of supporters, developers, and partners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
            {channels.map((channel, i) => (
              <div key={i} className="bg-surface border border-border p-8 rounded-[32px] hover:border-primary/50 transition-all flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-background border border-border rounded-full flex items-center justify-center text-3xl mb-6 shadow-inner">
                  {channel.icon}
                </div>
                <h3 className="text-2xl font-bold mb-2">{channel.name}</h3>
                <p className="text-primary font-bold text-sm mb-4">{channel.count}</p>
                <p className="text-text-secondary text-sm leading-relaxed mb-8">{channel.desc}</p>
                <a 
                  href={channel.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-full py-4 bg-background border border-border rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-border transition-all"
                >
                  Join Now <ExternalLink size={16} />
                </a>
              </div>
            ))}
          </div>

          <div className="bg-surface border border-border rounded-[40px] p-8 md:p-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                  <Megaphone className="text-primary" />
                  Latest Announcements
                </h2>
                <div className="space-y-8">
                  {[
                    { date: "May 10, 2024", title: "Connect Africa Partnering with MTN South Africa", type: "Partnership" },
                    { date: "May 5, 2024", title: "CAFR Staking Protocol Audit Completed by CertiK", type: "Security" },
                    { date: "April 28, 2024", title: "New Milestone: 50,000 Wallet Addresses Reached", type: "Ecosystem" },
                  ].map((news, i) => (
                    <div key={i} className="group cursor-pointer">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-bold text-primary uppercase">{news.type}</span>
                        <span className="text-xs text-text-secondary">{news.date}</span>
                      </div>
                      <h4 className="text-lg font-bold group-hover:text-primary transition-colors">{news.title}</h4>
                    </div>
                  ))}
                </div>
                <button className="mt-10 py-3 px-6 bg-primary text-background font-bold rounded-xl hover:scale-105 transition-transform">
                  View All News
                </button>
              </div>
              
              <div className="bg-background border border-border rounded-3xl p-8 flex flex-col items-center text-center relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-4">
                    <Users2 className="text-primary/10" size={120} />
                 </div>
                 <h3 className="text-2xl font-bold mb-4 relative z-10">Ambassador Program</h3>
                 <p className="text-text-secondary text-sm leading-relaxed mb-8 relative z-10">
                    Are you passionate about the future of finance in Africa? Become a Connect Africa Ambassador and help us spread the word.
                 </p>
                 <button className="py-3 px-8 bg-surface border border-border text-white font-bold rounded-xl hover:bg-border transition-all relative z-10">
                    Apply Now
                 </button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
