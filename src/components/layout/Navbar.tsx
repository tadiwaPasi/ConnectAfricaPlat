"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Wallet, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAccount, useConnect, useDisconnect } from "wagmi";
import { metaMask } from "wagmi/connectors";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Tokenomics", href: "/tokenomics" },
  { name: "Features", href: "/features" },
  { name: "Staking", href: "/staking" },
  { name: "Loans", href: "/loans" },
  { name: "AI Tasks", href: "/tasks" },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  
  const { address, isConnected } = useAccount();
  const { connect } = useConnect();
  const { disconnect } = useDisconnect();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        scrolled ? "bg-background/80 backdrop-blur-md border-b border-border py-3" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <Image 
            src="/logo_horizontal.png" 
            alt="Connect Africa Logo" 
            width={180} 
            height={40} 
            className="h-10 w-auto"
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          <div className="flex items-center space-x-6 mr-4 border-r border-border pr-6">
            <a href="#" className="text-text-secondary hover:text-primary transition-colors"><Twitter size={18} /></a>
            <a href="#" className="text-text-secondary hover:text-primary transition-colors"><Send size={18} /></a>
          </div>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                pathname === link.href ? "text-primary" : "text-text-secondary"
              )}
            >
              {link.name}
            </Link>
          ))}
          
          {isConnected ? (
            <div className="flex items-center space-x-3">
              <div className="bg-surface border border-border px-4 py-2 rounded-lg flex items-center space-x-2 text-sm">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="font-mono text-white/90">{formatAddress(address!)}</span>
              </div>
              <button 
                onClick={() => disconnect()}
                className="p-2 text-text-secondary hover:text-red-500 transition-colors"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <button 
              onClick={() => connect({ connector: metaMask() })}
              className="bg-primary text-background px-6 py-2.5 rounded-xl font-black text-sm flex items-center space-x-2 transition-all hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(2,227,144,0.2)]"
            >
              <Wallet size={18} />
              <span>Connect Wallet</span>
            </button>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center space-x-4">
          <button className="text-foreground p-2" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-surface border-b border-border overflow-hidden"
          >
            <div className="flex flex-col space-y-4 p-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "text-lg font-medium",
                    pathname === link.href ? "text-primary" : "text-text-secondary"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              
              {isConnected ? (
                <div className="flex flex-col space-y-4">
                  <div className="bg-background border border-border px-4 py-3 rounded-lg flex items-center space-x-2 justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="font-mono">{formatAddress(address!)}</span>
                  </div>
                  <button 
                    onClick={() => {
                      disconnect();
                      setIsOpen(false);
                    }}
                    className="w-full py-3 bg-red-500/10 text-red-500 rounded-lg font-bold flex items-center justify-center space-x-2"
                  >
                    <LogOut size={20} />
                    <span>Disconnect</span>
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => {
                    connect({ connector: metaMask() });
                    setIsOpen(false);
                  }}
                  className="bg-primary text-background px-5 py-3 rounded-lg font-bold text-base flex items-center justify-center space-x-2"
                >
                  <Wallet size={20} />
                  <span>Connect Wallet</span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
