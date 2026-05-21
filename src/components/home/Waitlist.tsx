"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";

export const Waitlist = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-primary/5 -z-10" />
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-black mb-6">Join the Revolution</h2>
          <p className="text-text-secondary text-lg mb-10 max-w-2xl mx-auto">
            Be the first to access the Connect Africa ecosystem and earn exclusive early-adopter rewards in CAFR tokens.
          </p>

          {submitted ? (
            <div className="bg-surface border border-primary/30 p-10 rounded-[40px] inline-block shadow-[0_0_50px_rgba(2,227,144,0.1)]">
              <h3 className="text-2xl font-black text-primary mb-2">You're on the list!</h3>
              <p className="text-text-secondary font-medium">We'll notify you as soon as we launch in your region.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto bg-surface/50 p-2 rounded-[30px] border border-border">
              <input
                type="email"
                placeholder="Enter your email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-transparent px-6 py-4 rounded-2xl text-white focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="bg-primary text-background px-10 py-4 rounded-2xl font-black text-lg flex items-center justify-center gap-2 hover:scale-105 transition-all shadow-[0_0_20px_rgba(2,227,144,0.3)]"
              >
                Join Waitlist <Send size={18} />
              </button>
            </form>
          )}

          <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-text-secondary font-medium">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span>SME Onboarding</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span>Early Staking</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span>Alpha Testing</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
