import type { Metadata } from "next";
import Hero from "@/components/v2/Hero";
import Marquee from "@/components/v2/Marquee";
import Intro from "@/components/v2/Intro";
import Programmes from "@/components/v2/Programmes";
import Founder from "@/components/v2/Founder";
import WhyBali from "@/components/v2/WhyBali";
import Fees from "@/components/v2/Fees";
import Campus from "@/components/v2/Campus";
import Teachers from "@/components/v2/Teachers";
import Study from "@/components/v2/Study";
import Reviews from "@/components/v2/Reviews";
import Faq from "@/components/v2/Faq";
import Closing from "@/components/v2/Closing";

export const metadata: Metadata = {
  title: { absolute: "Yoga Teacher Training in Bali | World Peace Yoga School" },
  alternates: { canonical: "/" },
  robots: { index: false },
};

/** Design variation 2: square-edged editorial layout on the same content and brand. */
export default function BaliPageV2() {
  return (
    <>
      <Hero />
      <Marquee />
      <Intro />
      <Programmes />
      <Founder />
      <WhyBali />
      <Fees />
      <Campus />
      <Teachers />
      <Study />
      <Reviews />
      <Faq />
      <Closing />
    </>
  );
}
