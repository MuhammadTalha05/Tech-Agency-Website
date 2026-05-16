import type { Metadata } from "next";
import { BadgeCheck, HeartHandshake, Lightbulb, Rocket, ShieldCheck, Users } from "lucide-react";
import { CtaButton } from "@/components/cta-button";
import { MotionDiv } from "@/components/motion-wrapper";
import { SectionHeader } from "@/components/section-header";
import { Card } from "@/components/ui/card";
import { fadeUp, itemFade, stagger } from "@/lib/animations";
import { processSteps, technologyStack } from "@/lib/services";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Digital Solutions & Automation Agency, a premium TechHorizonSoft agency for websites, automation, design, SEO, and marketing.",
};

const values = [
  { icon: ShieldCheck, title: "Trust first", copy: "Clear communication, honest guidance, and polished execution from the first call." },
  { icon: Lightbulb, title: "Simple strategy", copy: "We turn technical decisions into business-friendly plans you can understand." },
  { icon: Rocket, title: "Fast momentum", copy: "Lean workflows help your project move quickly without sacrificing quality." },
  { icon: HeartHandshake, title: "Long-term support", copy: "We build systems you can grow with, then stay available when you need help." },
];

export default function AboutPage() {
  return (
    <>
      <section className="premium-bg px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <MotionDiv {...fadeUp}>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-sky">About us</p>
            <h1 className="text-balance text-4xl font-black leading-tight sm:text-6xl">
              We build premium digital systems for businesses that want real growth.
            </h1>
            <p className="mt-6 text-lg leading-8 text-white/72">
              Digital Solutions & Automation Agency helps business owners launch better websites,
              automate repetitive work, improve customer journeys, and create marketing systems that
              feel clear, modern, and trustworthy.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <CtaButton size="lg" />
              <CtaButton label="Let’s Build Your Project" variant="secondary" size="lg" href="/contact" />
            </div>
          </MotionDiv>
          <Card className="p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {["Conversion-focused websites", "Automation workflows", "Brand and UI design", "SEO and marketing systems"].map(
                (item) => (
                  <div key={item} className="rounded-[8px] border border-sky/16 bg-sky/8 p-5">
                    <BadgeCheck className="h-6 w-6 text-sky" />
                    <p className="mt-4 font-semibold">{item}</p>
                  </div>
                ),
              )}
            </div>
          </Card>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Mission & vision"
            title="Make modern digital growth easier for business owners."
            description="Our mission is to remove confusion from websites, automation, and marketing. Our vision is a world where every serious business has clean systems that save time and create better customer experiences."
          />
          <div className="grid gap-5 lg:grid-cols-4">
            {values.map((value) => (
              <Card key={value.title} className="p-6">
                <value.icon className="h-8 w-8 text-sky" />
                <h3 className="mt-5 text-xl font-bold">{value.title}</h3>
                <p className="mt-3 leading-7 text-white/68">{value.copy}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-deep/36 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeader
            align="left"
            eyebrow="Why clients trust us"
            title="We care about the business result behind every screen and workflow."
            description="A beautiful site is only valuable if it helps customers understand you, trust you, and take action. That is how we plan every project."
          />
          <MotionDiv {...stagger} className="grid gap-5 sm:grid-cols-2">
            {[
              "Clear project roadmap",
              "Premium visual quality",
              "Mobile-first execution",
              "Automation that reduces manual effort",
              "SEO-aware structure",
              "Dedicated launch support",
            ].map((item) => (
              <MotionDiv key={item} {...itemFade}>
                <Card className="p-5">
                  <Users className="h-6 w-6 text-sky" />
                  <p className="mt-4 font-semibold">{item}</p>
                </Card>
              </MotionDiv>
            ))}
          </MotionDiv>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Workflow" title="A calm, structured process from first idea to launch." />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            {processSteps.map((step, index) => (
              <Card key={step} className="p-5">
                <span className="text-sm font-bold text-sky">0{index + 1}</span>
                <p className="mt-4 font-bold">{step}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-deep/36 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Technology" title="We use modern tools without making your project feel complicated." />
          <div className="flex flex-wrap justify-center gap-3">
            {technologyStack.map((tech) => (
              <span key={tech} className="rounded-full border border-sky/22 bg-sky/8 px-5 py-3 text-sm font-semibold">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="glass-panel mx-auto max-w-6xl rounded-[8px] p-8 text-center sm:p-12">
          <h2 className="text-balance text-3xl font-black sm:text-5xl">Let’s build something your customers can trust.</h2>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/72">
            Book a free consultation and we will help you choose the best next step for your business.
          </p>
          <div className="mt-8">
            <CtaButton size="lg" />
          </div>
        </div>
      </section>
    </>
  );
}
