import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function Terms() {
  return (
    <div className="flex-1 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-32 pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
          <div className="space-y-6 text-text-secondary">
            <p>Last updated: May 10, 2024</p>
            <p>By using the Connect Africa platform, you agree to these terms of service. Please read them carefully.</p>
            <h2 className="text-2xl font-bold text-white mt-8 mb-4">1. Use of Service</h2>
            <p>You must be of legal age to use this service. You are responsible for maintaining the security of your wallet and private keys.</p>
            <h2 className="text-2xl font-bold text-white mt-8 mb-4">2. Token Utility</h2>
            <p>CAFR is a utility token. Any value associated with the token is subject to market conditions. Connect Africa does not guarantee any specific value or return.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
