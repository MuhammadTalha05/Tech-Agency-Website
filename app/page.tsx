import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Layers3,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
} from "lucide-react";
import { CtaButton } from "@/components/cta-button";
import { AnimatedCounter, MotionDiv } from "@/components/motion-wrapper";
import { SectionHeader } from "@/components/section-header";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { fadeUp, itemFade, stagger } from "@/lib/animations";
import {
  categoryIconNames,
  processSteps,
  serviceCategories,
  slugify,
  technologyStack,
  whyChooseUs,
} from "@/lib/services";

const projects = [
  {
    title: "Automation Dashboard",
    type: "Operations System",
    copy: "A central command center for leads, tasks, reports, and team workflows.",
    image: "/project-automation-dashboard.svg",
  },
  {
    title: "High-Converting SaaS Site",
    type: "Website Development",
    copy: "A premium landing experience built to explain value quickly and capture demo calls.",
    image: "/project-saas-site.svg",
  },
  {
    title: "Local SEO Growth Engine",
    type: "SEO + Marketing",
    copy: "Search-ready pages, Google Business optimization, and lead tracking for a service brand.",
    image: "/project-seo-growth.svg",
  },
];

const testimonials = [
  {
    name: "Sarah M.",
    role: "Founder, local wellness studio",
    quote:
      "Before this, people were messaging us from three different places and nothing was organized. The new site and booking flow made inquiries easier to manage from day one.",
  },
  {
    name: "James R.",
    role: "Operations manager, home services company",
    quote:
      "What I appreciated most was how clearly everything was explained. We got a cleaner website, a better form process, and follow-up automation our team actually uses.",
  },
  {
    name: "Nadia K.",
    role: "Owner, online boutique",
    quote:
      "Our old store looked unfinished and customers kept asking basic questions. The redesign made the brand feel more trustworthy and the product pages are much easier to shop.",
  },
  {
    name: "Michael T.",
    role: "Co-founder, SaaS MVP",
    quote:
      "We had the product idea but no clear way to present it. They helped shape the landing page, dashboard flow, and demo request process without overcomplicating it.",
  },
  {
    name: "Priya S.",
    role: "Marketing lead, education business",
    quote:
      "The SEO work was practical, not confusing. We finally understood which pages mattered, what needed fixing, and how to improve local search visibility over time.",
  },
  {
    name: "Omar H.",
    role: "Director, logistics startup",
    quote:
      "The automation work saved us hours each week. Lead details, status updates, and internal reminders now move through one workflow instead of scattered spreadsheets.",
  },
  {
    name: "Emily C.",
    role: "Consultant, B2B services",
    quote:
      "The new website feels polished without feeling flashy. Clients understand what I offer faster, and the consultation button is finally bringing in serious inquiries.",
  },
  {
    name: "Bilal A.",
    role: "Manager, real estate agency",
    quote:
      "They built a clean lead capture system and connected it with our follow-up process. It feels simple for visitors and much easier for our sales team.",
  },
  {
    name: "Laura G.",
    role: "Founder, creative agency",
    quote:
      "The design direction was strong, but the best part was the structure. Every section had a purpose and the final site made our offer much clearer.",
  },
];

const faqs = [
  {
    q: "Can you help if I do not know exactly what I need?",
    a: "Yes. The consultation is designed to clarify your goals, current problems, budget, and best next step before any project begins.",
  },
  {
    q: "Do you build both websites and automation workflows?",
    a: "Yes. We combine website development, low-code tools, CRM flows, AI integrations, and marketing systems so your digital presence works as one business engine.",
  },
  {
    q: "How fast can a project launch?",
    a: "Simple landing pages can move quickly, while larger apps, dashboards, and automation systems depend on scope. After discovery, you receive a clear timeline.",
  },
  {
    q: "Will the website work well on mobile?",
    a: "Every page is designed responsively for mobile, tablet, and desktop with fast loading and clear calls to action.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="premium-bg relative overflow-hidden">
        <div className="blue-grid absolute inset-0" />
        <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <MotionDiv {...fadeUp} className="relative z-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky/25 bg-sky/10 px-4 py-2 text-sm font-semibold text-sky">
              <Sparkles className="h-4 w-4" />
              Premium digital systems for growing businesses
            </div>
            <h1 className="text-balance text-4xl font-black leading-tight text-white sm:text-5xl lg:text-7xl">
              Digital solutions that turn visitors into paying clients.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/74">
              We build stunning websites, automation systems, no-code tools, SEO foundations, and
              marketing engines that help business owners save time, win trust, and grow revenue.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <CtaButton size="lg" />
              <CtaButton label="Get Started" variant="secondary" size="lg" href="/contact" />
            </div>
            <div className="mt-8 grid gap-4 text-sm text-white/70 sm:grid-cols-3">
              {["Free strategy call", "Business-first planning", "Premium responsive delivery"].map(
                (item) => (
                  <span key={item} className="flex items-center gap-2">
                    <BadgeCheck className="h-4 w-4 text-sky" />
                    {item}
                  </span>
                ),
              )}
            </div>
          </MotionDiv>

          <MotionDiv
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative z-10"
          >
            <div className="glass-panel relative overflow-hidden rounded-[8px] p-5">
              <div className="absolute right-8 top-6 h-28 w-28 rounded-full bg-electric/35 blur-3xl" />
              <div className="grid gap-4">
                <div className="rounded-[8px] border border-sky/18 bg-navy/72 p-5">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-white/72">Lead Growth System</p>
                    <span className="rounded-full bg-electric/20 px-3 py-1 text-xs text-sky">Live</span>
                  </div>
                  <div className="mt-5 grid grid-cols-3 gap-3">
                    {["Website", "CRM", "AI"].map((label, index) => (
                      <MotionDiv
                        key={label}
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 3, delay: index * 0.25, repeat: Infinity }}
                        className="rounded-[8px] border border-sky/18 bg-sky/10 p-4 text-center"
                      >
                        <Layers3 className="mx-auto h-6 w-6 text-sky" />
                        <p className="mt-3 text-xs font-semibold">{label}</p>
                      </MotionDiv>
                    ))}
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Card className="p-5">
                    <TrendingUp className="h-8 w-8 text-sky" />
                    <p className="mt-5 text-3xl font-black">3.8x</p>
                    <p className="mt-2 text-sm text-white/62">More qualified inquiries</p>
                  </Card>
                  <Card className="p-5">
                    <ShieldCheck className="h-8 w-8 text-sky" />
                    <p className="mt-5 text-3xl font-black">24/7</p>
                    <p className="mt-2 text-sm text-white/62">Automated follow-up</p>
                  </Card>
                </div>
              </div>
            </div>
          </MotionDiv>
        </div>
      </section>

      <section className="section-glow relative px-4 py-20 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Services"
            title="Everything your business needs to look premium, operate smarter, and grow faster."
            description="Choose a single service or let us connect your website, automation, design, SEO, and marketing into one clear growth system."
          />
          <MotionDiv {...stagger} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {serviceCategories.map((category) => {
              const Icon = categoryIconNames[category.icon];
              return (
                <MotionDiv key={category.slug} {...itemFade}>
                  <Link href={`/services#${category.slug}`}>
                    <Card className="group h-full p-6 transition duration-300 hover:-translate-y-1 hover:border-sky/60 hover:bg-deep/66">
                      <Icon className="h-9 w-9 text-sky" />
                      <h3 className="mt-6 text-xl font-bold">{category.title}</h3>
                      <p className="mt-3 leading-7 text-white/68">{category.summary}</p>
                      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-sky">
                        Learn More <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                      </span>
                    </Card>
                  </Link>
                </MotionDiv>
              );
            })}
          </MotionDiv>
        </div>
      </section>

      <section className="bg-deep/38 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeader
            align="left"
            eyebrow="Why choose us"
            title="A business-first agency for owners who want clarity, not complexity."
            description="We translate digital strategy into practical systems that customers understand and teams can use."
          />
          <MotionDiv {...stagger} className="grid gap-4 sm:grid-cols-2">
            {whyChooseUs.map((item) => (
              <MotionDiv key={item} {...itemFade} className="rounded-[8px] border border-sky/18 bg-navy/50 p-5">
                <CheckCircle2 className="h-6 w-6 text-sky" />
                <p className="mt-4 font-semibold">{item}</p>
              </MotionDiv>
            ))}
          </MotionDiv>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Process"
            title="A smooth path from idea to launch, then growth."
            description="Every step is designed to keep your project clear, useful, and focused on business outcomes."
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            {processSteps.map((step, index) => (
              <MotionDiv key={step} {...fadeUp} transition={{ duration: 0.55, delay: index * 0.05 }}>
                <Card className="h-full p-5">
                  <span className="text-sm font-bold text-sky">0{index + 1}</span>
                  <p className="mt-5 font-bold">{step}</p>
                </Card>
              </MotionDiv>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-deep/32 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Technology"
            title="Modern tools selected for speed, reliability, and business impact."
          />
          <div className="flex flex-wrap justify-center gap-3">
            {technologyStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-sky/22 bg-sky/8 px-5 py-3 text-sm font-semibold text-white/82"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Projects"
            title="Project experiences built to feel polished, useful, and profitable."
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {projects.map((project) => (
              <Card key={project.title} className="group overflow-hidden p-0">
                <div className="relative h-52 overflow-hidden border-b border-sky/16 bg-deep">
                  <Image
                    src={project.image}
                    alt={`${project.title} project preview`}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/46 via-transparent to-transparent" />
                  <span className="absolute left-5 top-5 rounded-full bg-navy/75 px-3 py-1 text-xs font-semibold text-sky backdrop-blur">
                    {project.type}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold">{project.title}</h3>
                  <p className="mt-3 leading-7 text-white/68">{project.copy}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-deep/32 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden">
          <SectionHeader
            eyebrow="Testimonials"
            title="Practical feedback from business owners and teams."
            description="Specific, everyday results: clearer websites, smoother workflows, better lead handling, and digital systems that teams can actually use."
          />
          <div className="-mx-4 flex snap-x gap-5 overflow-x-auto px-4 pb-4 [scrollbar-color:#619CF3_#031A56] [scrollbar-width:thin]">
            {testimonials.map((testimonial) => (
              <Card
                key={testimonial.name}
                className="min-h-72 w-[86vw] shrink-0 snap-start p-6 sm:w-[420px] lg:w-[380px]"
              >
                <div className="flex gap-1 text-sky">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-5 leading-7 text-white/74">&ldquo;{testimonial.quote}&rdquo;</p>
                <p className="mt-6 font-bold">{testimonial.name}</p>
                <p className="text-sm text-white/56">{testimonial.role}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Projects completed", 120, "+"],
            ["Happy clients", 70, "+"],
            ["Automation workflows", 250, "+"],
            ["Support hours", 4000, "+"],
          ].map(([label, value, suffix]) => (
            <Card key={label as string} className="p-6 text-center">
              <p className="text-4xl font-black text-white">
                <AnimatedCounter value={value as number} suffix={suffix as string} />
              </p>
              <p className="mt-3 text-sm text-white/62">{label}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-deep/32 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <SectionHeader eyebrow="FAQ" title="Clear answers before you book a call." />
          <Card className="p-6">
            <Accordion type="single" collapsible>
              {faqs.map((faq) => (
                <AccordionItem key={slugify(faq.q)} value={slugify(faq.q)}>
                  <AccordionTrigger>{faq.q}</AccordionTrigger>
                  <AccordionContent>{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Card>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="glass-panel mx-auto max-w-6xl rounded-[8px] p-8 text-center sm:p-12">
          <h2 className="text-balance text-3xl font-black sm:text-5xl">
            Ready to build a digital system that earns trust and brings better leads?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/72">
            Book a free consultation and we will map the smartest next step for your website,
            automation, marketing, or full growth system.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <CtaButton size="lg" />
            <Button asChild variant="secondary" size="lg">
              <Link href="/services">Explore Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
