import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: {
    default: "Queer Gharana",
    template: "%s | Queer Gharana",
  },
  icons: {
    icon: "/Queer-Gharana/queer-gharana-logo.png",
  },
  description:
    "Queer Gharana is a welcoming, community-led LGBTQIA+ space in Navi Mumbai for queer, trans, and non-binary people and allies. Discover queer events, workshops, performances, open mics, and meetups in a safe, affirming space.",
  keywords: [
    "Queer Gharana",
    "LGBTQIA+ community",
    "Queer community India",
    "Queer events Navi Mumbai",
    "Queer-friendly space",
    "LGBTQ+ friendly",
    "Trans and non-binary community",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Queer Gharana",
    title: "Queer Gharana — LGBTQIA+ Community Space in Navi Mumbai",
    description:
      "A welcoming, community-led queer-friendly space in Navi Mumbai for queer, trans, and non-binary people and allies.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen flex flex-col bg-white text-black" style={{ fontFamily: "'Satoshi', system-ui, sans-serif" }}>
        <Header />
        <main className="flex-1 pt-14 lg:pt-[72px]" id="main-content">
          {children}
        </main>
        <Footer />
        <ScrollReveal />
      </body>
    </html>
  );
}
