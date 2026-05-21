import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function Privacy() {
  return (
    <div className="flex-1 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-32 pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
          <div className="space-y-6 text-text-secondary">
            <p>Last updated: May 10, 2024</p>
            <p>At Connect Africa, we take your privacy seriously. This policy describes how we collect, use, and protect your information when you use our platform.</p>
            <h2 className="text-2xl font-bold text-white mt-8 mb-4">1. Information We Collect</h2>
            <p>We collect information that you provide directly to us, such as your wallet address and email address if you choose to sign up for our newsletter.</p>
            <h2 className="text-2xl font-bold text-white mt-8 mb-4">2. How We Use Your Information</h2>
            <p>We use the information we collect to provide, maintain, and improve our services, and to communicate with you about updates and new features.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
