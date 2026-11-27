import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: {
    default: "Queer Gharana — A Safe Space for Queer Culture & Community",
    template: "%s | Queer Gharana",
  },
  description:
    "Queer Gharana is a community platform offering resources, events, a book club, and a blog for queer people in India.",
  keywords: ["queer community India", "LGBTQ+ resources India", "queer mental health", "queer book club"],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Queer Gharana",
    title: "Queer Gharana — A Safe Space for Queer Culture & Community",
    description: "Resources, events, stories, and community for queer people in India.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen flex flex-col bg-white text-black" style={{ fontFamily: "'Satoshi', system-ui, sans-serif" }}>
        <Header />
        <main className="flex-1 pt-16 lg:pt-20" id="main-content">
          {children}
        </main>
        <Footer />
        <ScrollReveal />
      </body>
    </html>
  );
}
