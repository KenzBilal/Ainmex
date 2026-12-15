import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import { QuoteProvider } from "@/components/QuoteList";
import { ThemeProvider } from "next-themes";
import SitePreloader from "@/components/layout/SitePreloader";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/ui/BackToTop";

import "./globals.css";
const SITE_URL = "https://ainmex.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: {
    default: "AINMEX | Industrial Equipment Supplier — Dubai, UAE",
    template: "%s | AINMEX",
  },
  description:
    "AINMEX — Connecting Industries Without Limits. Industrial sourcing across electrical solutions, mechanical components, automation and control, construction, oil and gas, and fire and safety. Based in Dubai, UAE.",
  keywords: [
    "industrial equipment supplier Dubai",
    "VFD drives UAE",
    "PLC HMI supplier",
    "switchgear UAE",
    "automation components Middle East",
    "circuit breakers Dubai",
    "industrial sensors",
    "Schneider Electric parts",
    "ABB Siemens supplier UAE",
    "AINMEX",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "AINMEX",
    url: SITE_URL,
    title: "AINMEX | Industrial Equipment Supplier — Dubai, UAE",
    description:
      "Connecting Industries Without Limits. Industrial sourcing across electrical, mechanical, automation, construction, oil and gas, and fire and safety categories.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AINMEX — Industrial Equipment Supplier",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AINMEX | Industrial Equipment Supplier",
    description:
      "Industrial equipment sourcing across six supply categories. Based in Dubai, UAE.",
    images: ["/og-image.png"],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "AINMEX",
  url: SITE_URL,
  logo: `${SITE_URL}/logo-light.png`,
  email: "info@ainmex.com",
  telephone: "+971509232916",
  address: {
    "@type": "PostalAddress",
    streetAddress: "FZ LLC, Union Co-op — 1st Floor, Al Twar 1",
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange={false}
        >
          <SitePreloader />
          <QuoteProvider>
            <Navbar />
            <main id="main-content" tabIndex={-1}>
              {children}
            </main>
            <Footer />
            <BackToTop />
          </QuoteProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
