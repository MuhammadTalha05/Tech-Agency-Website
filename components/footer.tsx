import Link from "next/link";
import { Facebook, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { CtaButton } from "@/components/cta-button";
import { NewsletterForm } from "@/components/newsletter-form";
import { serviceCategories } from "@/lib/services";

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/techhorizonsoft",
    icon: Facebook,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/techhorizonsoft",
    icon: Linkedin,
  },
  {
    label: "Email",
    href: "mailto:techhorizonsoft@gmail.com",
    icon: Mail,
  },
];

export function Footer() {
  return (
    <footer className="border-t border-sky/16 bg-navy">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr] lg:px-8">
        <div>
          <p className="text-xl font-bold">Digital Solutions & Automation Agency</p>
          <p className="mt-4 max-w-sm leading-7 text-white/68">
            Premium websites, automation systems, design, SEO, and marketing built to help real
            businesses win more customers.
          </p>
          <div className="mt-6">
            <CtaButton />
          </div>
        </div>
        <div>
          <p className="font-semibold text-white">Company</p>
          <div className="mt-4 grid gap-3 text-sm text-white/68">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/services">Services</Link>
            <Link href="/contact">Contact Us</Link>
          </div>
        </div>
        <div>
          <p className="font-semibold text-white">Services</p>
          <div className="mt-4 grid gap-3 text-sm text-white/68">
            {serviceCategories.map((category) => (
              <Link key={category.slug} href={`/services#${category.slug}`}>
                {category.title.replace(" Services", "")}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="font-semibold text-white">Newsletter</p>
          <p className="mt-4 text-sm leading-6 text-white/68">
            Get practical ideas for growth, websites, and automation.
          </p>
          <NewsletterForm />
          <div className="mt-5 grid gap-3 text-sm text-white/68">
            <span className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-sky" /> techhorizonsoft@gmail.com
            </span>
            <span className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-sky" /> +92 309 0494920
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-sky" /> Remote agency serving global clients
            </span>
          </div>
          <div className="mt-5 flex gap-3">
            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                aria-label={item.label}
                className="grid h-10 w-10 place-items-center rounded-full border border-sky/22 bg-sky/8 text-sky"
              >
                <item.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-sky/12 py-5 text-center text-sm text-white/55">
        © 2026 TechHorizonSoft. All rights reserved.
      </div>
    </footer>
  );
}
