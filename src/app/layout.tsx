import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/ui/BackToTop";
import "./globals.css";

const SITE_URL = "https://ainmex.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "AINMEX | Industrial Equipment Supplier — Dubai, UAE",
    template: "%s | AINMEX",
  },
  description:
    "AINMEX — Connecting Industries Without Limits. Industrial equipment supplier of automation components, electrical systems, VFDs, PLCs, switchgear and more from 19+ global manufacturers. Based in Dubai, UAE.",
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
    description: "Connecting Industries Without Limits. Genuine industrial automation and electrical components from 19+ global brands. VFDs, PLCs, switchgear, sensors and more.",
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
    description: "Genuine industrial automation and electrical components. 19+ global brands. Dubai, UAE.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          <Navbar />
          <main>{children}</main>
          <Footer />
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
