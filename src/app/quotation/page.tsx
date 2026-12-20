import type { Metadata } from "next";
import { QuotationView } from "@/components/quotation/QuotationView";
import { BrandGradientDefs } from "@/components/BrandGradientDefs";
import { areaServedPhuket, businessEntityId, localServiceProvider } from "@/lib/schema";
import { quotationHero, quotationPackages, quotationPath } from "@/lib/quotation-content";
import { defaultOgImage, siteConfig } from "@/lib/utils";

const pageUrl = `${siteConfig.url}${quotationPath}`;
const pageTitle = "ใบเสนอราคาดูแลโฆษณา Google และ Meta ภูเก็ต";
const pageDescription =
  "ใบเสนอราคาบริการดูแล Google Ads และ Meta Ads สำหรับธุรกิจในภูเก็ต ค่าบริการ 6,000 / 5,000 / 4,000 / 3,000 บาทต่อเดือนตามระยะสัญญา ไม่รวมงบโฆษณา";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: pageUrl },
  robots: { index: true, follow: true },
  keywords: [
    "ใบเสนอราคา",
    "ใบเสนอราคายิงแอด ภูเก็ต",
    "รับทำ Google Ads ภูเก็ต",
    "รับยิงแอด Facebook ภูเก็ต",
    "ค่าบริการดูแลโฆษณา ภูเก็ต",
  ],
  openGraph: {
    title: `${pageTitle} | PhuketSEO`,
    description: pageDescription,
    url: pageUrl,
    siteName: "PhuketSEO",
    locale: "th_TH",
    type: "website",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | PhuketSEO`,
    description: pageDescription,
    images: [defaultOgImage.url],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "หน้าแรก", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "ราคาบริการ", item: `${siteConfig.url}/pricing` },
        { "@type": "ListItem", position: 3, name: "ใบเสนอราคา", item: pageUrl },
      ],
    },
    { "@id": businessEntityId },
    {
      "@type": "Service",
      name: quotationHero.h1,
      description: pageDescription,
      provider: localServiceProvider,
      areaServed: areaServedPhuket,
      url: pageUrl,
      offers: quotationPackages.map((pkg) => ({
        "@type": "Offer",
        name: pkg.name,
        price: pkg.monthlyPrice.replace(",", ""),
        priceCurrency: "THB",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: pkg.monthlyPrice.replace(",", ""),
          priceCurrency: "THB",
          unitText: "MONTH",
        },
        url: pageUrl,
      })),
    },
  ],
};

export default function QuotationPage() {
  return (
    <>
      <BrandGradientDefs />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <QuotationView />
    </>
  );
}
