import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, HelpCircle, ShieldCheck } from "lucide-react";
import { CtaButton } from "@/components/cta-button";
import { SectionHeader } from "@/components/section-header";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";
import {
  allServices,
  getService,
  processSteps,
  serviceBenefits,
  serviceCategories,
  serviceFeatures,
  slugify,
} from "@/lib/services";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return allServices.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.summary,
    openGraph: {
      title: `${service.title} | Digital Solutions & Automation Agency`,
      description: service.summary,
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = allServices
    .filter((item) => item.categorySlug === service.categorySlug && item.slug !== service.slug)
    .slice(0, 6);
  const category = serviceCategories.find((item) => item.slug === service.categorySlug);

  const faqs = [
    {
      q: `What does ${service.title} include?`,
      a: `It includes planning, user-friendly structure, professional execution, testing, and guidance so the final ${service.title.toLowerCase()} is useful for your business.`,
    },
    {
      q: "How does this help my business grow?",
      a: "It improves the way customers discover, understand, and interact with your business, while reducing friction in the steps that lead to inquiries or sales.",
    },
    {
      q: "Can you customize it for my industry?",
      a: "Yes. We adapt strategy, content, visuals, features, and automation flows around your customers, offer, budget, and internal workflow.",
    },
    {
      q: "How do we start?",
      a: "Book a free consultation. We will review your goals, current setup, and the most practical next step before recommending a project scope.",
    },
  ];

  return (
    <>
      <section className="premium-bg px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-sky">
            {service.category}
          </p>
          <h1 className="text-balance text-4xl font-black leading-tight sm:text-6xl">
            {service.title}
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/72">{service.summary}</p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <CtaButton size="lg" />
            <CtaButton label="Let’s Build Your Project" variant="secondary" size="lg" href="/contact" />
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeader
            align="left"
            eyebrow="Overview"
            title={`${service.title} designed around business outcomes.`}
            description={`We keep ${service.title.toLowerCase()} clear, professional, and focused on the result that matters most: helping your customers trust you and take the next step.`}
          />
          <Card className="p-6 sm:p-8">
            <h2 className="text-2xl font-black">What you get</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {serviceFeatures(service.title).map((feature) => (
                <div key={feature} className="rounded-[8px] border border-sky/16 bg-sky/8 p-4">
                  <CheckCircle2 className="h-5 w-5 text-sky" />
                  <p className="mt-3 text-sm font-semibold leading-6">{feature}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      <section className="bg-deep/36 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Benefits"
            title="Built to make your business easier to understand, trust, and buy from."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {serviceBenefits(service.title).map((benefit) => (
              <Card key={benefit} className="p-6">
                <ShieldCheck className="h-7 w-7 text-sky" />
                <p className="mt-5 font-semibold leading-7">{benefit}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Process" title="A focused process that keeps your project moving." />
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
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeader
            align="left"
            eyebrow="Why choose us"
            title="Premium execution without confusing technical noise."
            description="We explain the important decisions in plain language, keep the user experience clean, and focus the project on growth."
          />
          <Card className="p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {["Clear strategy", "Responsive delivery", "Conversion-first copy", "Launch support"].map(
                (item) => (
                  <div key={item} className="rounded-[8px] border border-sky/16 bg-navy/45 p-5">
                    <CheckCircle2 className="h-5 w-5 text-sky" />
                    <p className="mt-3 font-semibold">{item}</p>
                  </div>
                ),
              )}
            </div>
          </Card>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <SectionHeader eyebrow="FAQ" title={`Questions about ${service.title}.`} />
          <Card className="p-6">
            <Accordion type="single" collapsible>
              {faqs.map((faq) => (
                <AccordionItem key={slugify(faq.q)} value={slugify(faq.q)}>
                  <AccordionTrigger>
                    <span className="flex items-center gap-3">
                      <HelpCircle className="h-5 w-5 text-sky" />
                      {faq.q}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Card>
        </div>
      </section>

      {related.length ? (
        <section className="bg-deep/36 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeader eyebrow="Related services" title={`More ways we can help with ${category?.title ?? "your project"}.`} />
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link key={item.slug} href={`/services/${item.slug}`}>
                  <Card className="group h-full p-5 transition hover:-translate-y-1 hover:border-sky/60">
                    <h3 className="font-bold">{item.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-white/66">{item.summary}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-sky">
                      Learn More <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </span>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="glass-panel mx-auto max-w-6xl rounded-[8px] p-8 text-center sm:p-12">
          <h2 className="text-balance text-3xl font-black sm:text-5xl">
            Ready to discuss {service.title.toLowerCase()}?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/72">
            Book a free consultation and get a practical plan for your goals, timeline, and budget.
          </p>
          <div className="mt-8">
            <CtaButton size="lg" />
          </div>
        </div>
      </section>
    </>
  );
}
