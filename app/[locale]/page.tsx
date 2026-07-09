import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";

const BASE = "https://www.skatulaslatkog.com";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const hr = locale === "hr";
  const title = hr
    ? "Škatula slatkog | Slastičarnica Split"
    : "Škatula slatkog | Pastry Shop Split";
  const description = hr
    ? "Ručno rađene slastice iz Splita — entremeti, torte, petit fours i prigodne torte po narudžbi. Inspirirani Mediteranom i dalmatinskom tradicijom."
    : "Handcrafted pastries from Split, Croatia — entremets, cakes, petit fours and custom occasion cakes. Inspired by the Mediterranean and Dalmatian tradition.";
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `${BASE}/${locale}`,
      images: [{ url: "/pastries/skatula-mediterana/limone-di-dalmacija/image3.jpeg", width: 1200, height: 800, alt: "Škatula slatkog" }],
    },
    alternates: {
      canonical: `${BASE}/${locale}`,
      languages: {
        hr: `${BASE}/hr`,
        en: `${BASE}/en`,
      },
    },
  };
}

export default function HomePage() {
  return (
    <>
      <JsonLd />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
