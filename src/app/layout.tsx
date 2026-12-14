import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import { ThemeProvider } from "next-themes";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/ui/BackToTop";
import MobileThumbDock from "@/components/layout/MobileThumbDock";
import SitePreloader from "@/components/layout/SitePreloader";
import "./globals.css";
import "./mobile-enhancements.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfcfe" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1421" },
  ],
};

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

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
    "Schneider Electric distributor",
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
    description: "Industrial equipment sourcing across six supply categories. Based in Dubai, UAE.",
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${manrope.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          <SitePreloader />
          <Navbar />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <MobileThumbDock />
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
