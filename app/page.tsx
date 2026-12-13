import Devices from "@/components/sections/Devices";
import Features from "@/components/sections/Features";
import Hero from "@/components/sections/Hero";
import PricingSection from "@/components/sections/PricingSection";
import Story from "@/components/sections/Story";
import Ticker from "@/components/sections/Ticker";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Ticker />
      <Story />
      <Features />
      <Devices />
      <PricingSection />
    </>
  );
}
