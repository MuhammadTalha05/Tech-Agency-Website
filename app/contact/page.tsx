import type { Metadata } from "next";
import { CalendarDays, Mail, MapPin, MessageSquare } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { CtaButton } from "@/components/cta-button";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Digital Solutions & Automation Agency to discuss website development, automation, design, SEO, or marketing services.",
};

export default function ContactPage() {
  return (
    <>
      <section className="premium-bg px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-sky">Contact us</p>
          <h1 className="text-balance text-4xl font-black leading-tight sm:text-6xl">
            Tell us what you want to build. We’ll help you plan the smartest next step.
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/72">
            Share your project goals, preferred service, and budget. You can also book a free
            consultation if you want to talk through the best approach first.
          </p>
          <div className="mt-8 flex justify-center">
            <CtaButton label="Schedule a Call" size="lg" />
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.65fr_0.35fr]">
          <Card className="p-6 sm:p-8">
            <h2 className="text-2xl font-black">Project Request</h2>
            <p className="mt-3 leading-7 text-white/68">
              Fill out the form and we will review your request with care.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </Card>

          <div className="grid gap-5">
            {[
              {
                icon: Mail,
                title: "Email",
                copy: "hello@techhorizonsoft.com",
              },
              {
                icon: CalendarDays,
                title: "Consultation",
                copy: "Book a free 30-minute strategy call.",
              },
              {
                icon: MessageSquare,
                title: "Response",
                copy: "We review serious inquiries and respond with practical next steps.",
              },
              {
                icon: MapPin,
                title: "Location",
                copy: "Remote agency serving clients worldwide.",
              },
            ].map((item) => (
              <Card key={item.title} className="p-6">
                <item.icon className="h-8 w-8 text-sky" />
                <h3 className="mt-5 text-xl font-bold">{item.title}</h3>
                <p className="mt-3 leading-7 text-white/68">{item.copy}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-deep/36 px-4 py-20 sm:px-6 lg:px-8">
        <div className="glass-panel mx-auto max-w-6xl rounded-[8px] p-8 text-center sm:p-12">
          <h2 className="text-balance text-3xl font-black sm:text-5xl">Prefer to talk first?</h2>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/72">
            Book your free consultation and we will help you define scope, priorities, and budget.
          </p>
          <div className="mt-8">
            <CtaButton size="lg" />
          </div>
        </div>
      </section>
    </>
  );
}
