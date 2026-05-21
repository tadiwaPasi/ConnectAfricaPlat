import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Twitter, Send, Github } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-surface border-t border-border pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-1">
          <Link href="/" className="flex items-center space-x-2 mb-6">
            <Image 
              src="/logo_horizontal.png" 
              alt="Connect Africa Logo" 
              width={160} 
              height={36} 
              className="h-9 w-auto"
            />
          </Link>
          <p className="text-text-secondary text-sm leading-relaxed">
            A blockchain-powered utility ecosystem designed to solve real African infrastructure and financial access problems.
          </p>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Product</h4>
          <ul className="space-y-4 text-sm text-text-secondary">
            <li><Link href="/staking" className="hover:text-primary transition-colors">Staking</Link></li>
            <li><Link href="/loans" className="hover:text-primary transition-colors">Microfinance</Link></li>
            <li><Link href="/tasks" className="hover:text-primary transition-colors">AI Rewards</Link></li>
            <li><Link href="/features" className="hover:text-primary transition-colors">Features</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Developers</h4>
          <ul className="space-y-4 text-sm text-text-secondary">
            <li><Link href="/dev-hub" className="hover:text-primary transition-colors">API Docs</Link></li>
            <li><Link href="/dev-hub" className="hover:text-primary transition-colors">Smart Contracts</Link></li>
            <li><Link href="/dev-hub" className="hover:text-primary transition-colors">Github</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Community</h4>
          <div className="flex space-x-4 mb-6">
            <a href="https://twitter.com/ConnectAfrica" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary transition-all">
              <Twitter size={20} />
            </a>
            <a href="https://t.me/ConnectAfrica" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary transition-all">
              <Send size={20} />
            </a>
            <a href="https://discord.gg/ConnectAfrica" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary transition-all">
              <MessageSquare size={20} />
            </a>
            <a href="https://github.com/ConnectAfrica" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary transition-all">
              <Github size={20} />
            </a>
          </div>
          <p className="text-text-secondary text-sm">
            Join 50k+ members building the future of African finance.
          </p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-text-secondary">
        <p>© 2024 Connect Africa. All rights reserved.</p>
        <div className="flex space-x-8 mt-4 md:mt-0">
          <Link href="/privacy" className="hover:text-primary">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-primary">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
};
