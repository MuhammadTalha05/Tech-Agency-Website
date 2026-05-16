import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CtaButton } from "@/components/cta-button";
import { SectionHeader } from "@/components/section-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { categoryIconNames, serviceCategories, slugify } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore premium website development, low-code, no-code, graphic design, SEO, and marketing services from Digital Solutions & Automation Agency.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="premium-bg px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-sky">Services</p>
          <h1 className="text-balance text-4xl font-black leading-tight sm:text-6xl">
            Premium digital services built to grow your business.
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/72">
            From custom websites to automation, no-code systems, design, SEO, and paid marketing,
            our services are designed to make your business easier to trust and easier to buy from.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <CtaButton size="lg" />
            <CtaButton label="Schedule a Call" variant="secondary" size="lg" />
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="What we do"
            title="Choose the service you need, or ask us to design the full system."
          />
          <div className="grid gap-8">
            {serviceCategories.map((category) => {
              const Icon = categoryIconNames[category.icon];
              return (
                <Card key={category.slug} id={category.slug} className="scroll-mt-28 p-6 sm:p-8">
                  <div className="grid gap-8 lg:grid-cols-[0.35fr_0.65fr]">
                    <div>
                      <Icon className="h-10 w-10 text-sky" />
                      <h2 className="mt-5 text-2xl font-black">{category.title}</h2>
                      <p className="mt-4 leading-7 text-white/68">{category.summary}</p>
                      <div className="mt-6">
                        <CtaButton label="Book Free Consultation" />
                      </div>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {category.services.map((service) => (
                        <Link key={service} href={`/services/${slugify(service)}`}>
                          <div className="group h-full rounded-[8px] border border-sky/16 bg-navy/45 p-4 transition hover:-translate-y-1 hover:border-sky/60 hover:bg-sky/10">
                            <CheckCircle2 className="h-5 w-5 text-sky" />
                            <p className="mt-3 font-semibold">{service}</p>
                            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-sky">
                              Learn More <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-deep/36 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {["Clear planning", "Premium execution", "Conversion focus"].map((item) => (
            <Card key={item} className="p-6">
              <h3 className="text-xl font-bold">{item}</h3>
              <p className="mt-3 leading-7 text-white/68">
                Every service is planned around your goals, delivered with polished quality, and
                shaped to move customers toward action.
              </p>
            </Card>
          ))}
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="glass-panel mx-auto max-w-6xl rounded-[8px] p-8 text-center sm:p-12">
          <h2 className="text-balance text-3xl font-black sm:text-5xl">Not sure which service fits?</h2>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/72">
            Tell us what you want to improve. We will recommend the simplest, highest-impact path.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <CtaButton size="lg" />
            <Button asChild variant="secondary" size="lg">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
