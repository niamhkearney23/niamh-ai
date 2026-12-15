import { Hero } from "@/components/sections/hero";
import { Intro } from "@/components/sections/intro";
import { About } from "@/components/sections/about";
import { GuidesSection } from "@/components/sections/guides-section";
import { Statement } from "@/components/sections/statement";
import { WorkWithMe } from "@/components/sections/work-with-me";
import { Demos } from "@/components/sections/demos";
import { Building } from "@/components/sections/building";
import { AIStack } from "@/components/sections/ai-stack";
import { NewsletterSignup } from "@/components/sections/newsletter-signup";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <About />
      <GuidesSection />
      <Statement />
      <WorkWithMe />
      <Demos />
      <Building />
      <AIStack />
      <NewsletterSignup />
    </>
  );
}
