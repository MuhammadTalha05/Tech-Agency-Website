import type { Metadata } from "next";
import "./globals.css";
import { FloatingCta } from "@/components/floating-cta";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";

const siteTitle = "Digital Solutions & Automation Agency | TechHorizonSoft";
const siteDescription =
  "Premium website development, automation, no-code systems, design, SEO, and marketing services for businesses that want more leads and smoother operations.";

export const metadata: Metadata = {
  title: {
    default: siteTitle,
    template: "%s | Digital Solutions & Automation Agency",
  },
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: "website",
    images: ["/ths-logo-web-2.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/ths-logo-web-2.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    other: [
      { rel: "icon", url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { rel: "icon", url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  },
  metadataBase: new URL("https://techhorizonsoft.com"),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="min-h-screen pt-20">{children}</main>
        <Footer />
        <FloatingCta />
      </body>
    </html>
  );
}
