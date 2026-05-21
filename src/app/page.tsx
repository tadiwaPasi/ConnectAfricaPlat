import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { DashboardTeaser } from "@/components/home/DashboardTeaser";
import { CoreUtilities } from "@/components/home/CoreUtilities";
import { TokenOverview } from "@/components/home/TokenOverview";
import { Waitlist } from "@/components/home/Waitlist";

export default function Home() {
  return (
    <div className="flex-1 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <DashboardTeaser />
        <CoreUtilities />
        <TokenOverview />
        <Waitlist />
      </main>
      <Footer />
    </div>
  );
}
