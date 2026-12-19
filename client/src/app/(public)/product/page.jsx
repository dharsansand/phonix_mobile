import { Suspense } from "react";
import ProductCatalogueClient from "./ProductCatalogueClient";
import { CatalogueGridSkeleton } from "../../componses/SkeletonLoader";

// 🟢 1. Next.js SEO Metadata
export const metadata = {
  title: "Mobile Accessories & Spares in Tiruppur | Phonix Mobile",
  description:
    "Shop genuine mobile accessories in Tiruppur: GaN fast chargers, armor cases, 9H tempered glass, earbuds & OEM spares at best prices. Visit Phonix Mobile!",
  keywords: [
    "Mobile Accessories Tiruppur",
    "Mobile Accessories Tirupur",
    "Fast Chargers Tiruppur",
    "iPhone Cases Tiruppur",
    "Tempered Glass Tiruppur",
    "Original Mobile Spare Parts Tiruppur",
    "Phonix Mobile Store",
  ],
  alternates: {
    canonical: "https://www.phonixmobile.store/product",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Mobile Accessories & Spares in Tiruppur | Phonix Mobile",
    description:
      "Original fast chargers, rugged cases, 9H tempered glass, audio gear, and OEM spare parts in Periyar Colony, Tirupur.",
    url: "https://www.phonixmobile.store/product",
    siteName: "Phonix Mobile",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "https://res.cloudinary.com/dujuxbpv3/image/upload/v1790317185/ChatGPT_Image_Sep_25_2026_11_49_04_AM_fkbitc.png",
        width: 1200,
        height: 630,
        alt: "Phonix Mobile Accessories Collection Tiruppur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mobile Accessories & Spares in Tiruppur | Phonix Mobile",
    description:
      "Genuine GaN chargers, shockproof cases, tempered glass & OEM spares in Tiruppur.",
    images: [
      "https://res.cloudinary.com/dujuxbpv3/image/upload/v1790317185/ChatGPT_Image_Sep_25_2026_11_49_04_AM_fkbitc.png",
    ],
  },
};

export default function ProductsPage() {
  const catalogueSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Phonix Mobile Accessories & Spares Catalogue",
    url: "https://www.phonixmobile.store/product",
    description:
      "Explore genuine smartphone accessories, fast chargers, and replacement components by Phonix Mobile.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(catalogueSchema) }}
      />
      <Suspense fallback={<CatalogueGridSkeleton count={8} />}>
        <ProductCatalogueClient />
      </Suspense>
    </>
  );
}
