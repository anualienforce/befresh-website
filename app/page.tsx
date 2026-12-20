import Audience from "@/components/home/Audience";
import Customs from "@/components/home/Customs";
import Everything from "@/components/home/Everything";
import Faq from "@/components/home/Faq";
import Features from "@/components/home/Features";
import GetApp from "@/components/home/GetApp";
import Hero from "@/components/home/Hero";
import Journey from "@/components/home/Journey";
import Market from "@/components/home/Market";
import Marquee from "@/components/home/Marquee";
import Pricing from "@/components/home/Pricing";
import Statement from "@/components/home/Statement";
import Steps from "@/components/home/Steps";
import Unload from "@/components/home/Unload";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Statement />
      <Unload />
      <Marquee />
      <Journey />
      <Audience />
      <Customs />
      <Market />
      <Features />
      <Everything />
      <Steps />
      <Pricing />
      <Faq />
      <GetApp />
    </>
  );
}
