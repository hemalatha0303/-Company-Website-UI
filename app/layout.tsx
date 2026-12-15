import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Figtree } from "next/font/google";
import { Footer, MobileActionBar } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { company } from "@/lib/company";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
});

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow",
});

export const metadata: Metadata = {
  metadataBase: new URL(company.website),
  title: {
    default:
      "Covenant Infra Projects LLP | Structural steel, PEB and civil works in Hyderabad",
    template: "%s | Covenant Infra Projects LLP",
  },
  description:
    "Covenant Infra Projects LLP (LLPIN ACD-3042) fabricates structural steel and builds pre-engineered buildings, industrial sheds, gates, and civil works from Himayatnagar, Hyderabad.",
  applicationName: company.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: company.name,
    url: company.website,
    images: [
      {
        url: "/images/crane.jpg",
        width: 1600,
        height: 1067,
        alt: "Crane over a construction site",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#14181d",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${figtree.variable} ${barlow.variable}`}>
      <body className="antialiased">
        <JsonLd />
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:bg-paper focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
