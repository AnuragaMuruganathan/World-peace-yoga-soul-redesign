import type { Metadata } from "next";
import Hero from "@/components/bali/Hero";
import About from "@/components/bali/About";
import Founder from "@/components/bali/Founder";
import WhyBali from "@/components/bali/WhyBali";
import Courses from "@/components/bali/Courses";
import Fees from "@/components/bali/Fees";
import Accommodation from "@/components/bali/Accommodation";
import Career from "@/components/bali/Career";
import Teachers from "@/components/bali/Teachers";
import Lineage from "@/components/bali/Lineage";
import Learn from "@/components/bali/Learn";
import Books from "@/components/bali/Books";
import Locations from "@/components/bali/Locations";
import Reviews from "@/components/bali/Reviews";
import FaqPolicies from "@/components/bali/FaqPolicies";
import ContactBand from "@/components/bali/ContactBand";
import JsonLd, { faqLd, organizationLd } from "@/components/JsonLd";
import { faqs } from "@/data/content";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function BaliPage() {
  return (
    <>
      <JsonLd data={[organizationLd, faqLd(faqs)]} />
      <Hero />
      <About />
      <Founder />
      <WhyBali />
      <Courses />
      <Fees />
      <Accommodation />
      <Career />
      <Teachers />
      <Lineage />
      <Learn />
      <Books />
      <Locations />
      <Reviews />
      <FaqPolicies />
      <ContactBand />
    </>
  );
}
