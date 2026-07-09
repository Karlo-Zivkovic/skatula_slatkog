import type { Metadata } from "next";
import { Dancing_Script, Inter } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { CartProvider } from "@/lib/cart-context";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import CookieBanner from "@/components/CookieBanner";
import "../globals.css";

const dancingScript = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700"],
});

const inter = Inter({
  variable: "--font-lato",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "700"],
  display: "block",
});

const BASE = "https://www.skatulaslatkog.com";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const hr = locale === "hr";
  return {
    metadataBase: new URL(BASE),
    title: {
      default: hr
        ? "Škatula slatkog | Slastičarnica Split"
        : "Škatula slatkog | Pastry Shop Split",
      template: "%s | Škatula slatkog",
    },
    description: hr
      ? "Ručno rađene slastice iz Splita — entremeti, torte, petit fours i prigodne torte po narudžbi. Inspirirani Mediteranom i dalmatinskom tradicijom."
      : "Handcrafted pastries from Split, Croatia — entremets, cakes, petit fours and custom occasion cakes. Inspired by the Mediterranean.",
    openGraph: {
      siteName: "Škatula slatkog",
      images: [{ url: "/pastries/skatula-mediterana/limone-di-dalmacija/image3.jpeg", width: 1200, height: 800, alt: "Škatula slatkog" }],
      locale: hr ? "hr_HR" : "en_GB",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      images: ["/pastries/skatula-mediterana/limone-di-dalmacija/image3.jpeg"],
    },
    alternates: {
      languages: {
        hr: `${BASE}/hr`,
        en: `${BASE}/en`,
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${dancingScript.variable} ${inter.variable}`}
      data-scroll-behavior="smooth"
    >
      <body className={`${inter.className} min-h-screen flex flex-col antialiased`}>
        <NextIntlClientProvider messages={messages}>
          <CartProvider>
            {children}
          </CartProvider>
        </NextIntlClientProvider>
        <GoogleAnalytics />
        <CookieBanner />
      </body>
    </html>
  );
}
