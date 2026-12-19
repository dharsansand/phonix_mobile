import ServicesClient from "./ServicesClient";

// 🟢 1. Next.js 14/15 SEO Metadata
export const metadata = {
  title: "Mobile Repair Services in Tiruppur | Screen, Battery & IC",
  description:
    "Expert mobile repair services in Tiruppur: original screen replacement, battery swap, water damage & chip-level IC fixes, 90-day warranty. Book in Tirupur!",
  keywords: [
    "Mobile Repair Services Tiruppur",
    "Mobile Repair Services Tirupur",
    "Screen Replacement Tiruppur",
    "iPhone Display Repair Tiruppur",
    "Samsung Motherboard IC Fix",
    "Battery Replacement Tiruppur",
    "Broken Glass Separation Tiruppur",
    "Water Damage Phone Repair Tiruppur",
    "Phonix Mobile Repair Services",
  ],
  alternates: {
    canonical: "https://www.phonixmobile.store/services",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Mobile Repair Services in Tiruppur | Screen, Battery & IC",
    description:
      "Original screen replacement, battery swap, water damage recovery & chip-level IC fixes with a 90-day warranty in Tirupur.",
    url: "https://www.phonixmobile.store/services",
    siteName: "Phonix Mobile",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "https://res.cloudinary.com/dujuxbpv3/image/upload/v1790317185/ChatGPT_Image_Sep_25_2026_11_49_04_AM_fkbitc.png",
        width: 1200,
        height: 630,
        alt: "Phonix Mobile Repair Services Tiruppur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mobile Repair Services in Tiruppur | Screen, Battery & IC",
    description:
      "Original screen replacement, battery swap & chip-level IC repairs with 90-day warranty in Periyar Colony, Tirupur.",
    images: [
      "https://res.cloudinary.com/dujuxbpv3/image/upload/v1790317185/ChatGPT_Image_Sep_25_2026_11_49_04_AM_fkbitc.png",
    ],
  },
};

export default function ServicesPage() {
  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Mobile Phone Repair",
    provider: {
      "@type": "LocalBusiness",
      // Recommended: Use the exact name from your Google Maps profile
      name: "PhonixMobile Service Center & CustmKart",
      telephone: "+917502634924",
      url: "https://www.phonixmobile.store",
      // ✅ FIX 1: Added image to satisfy the 'image' warning
      image:
        "https://res.cloudinary.com/dujuxbpv3/image/upload/v1790317185/ChatGPT_Image_Sep_25_2026_11_49_04_AM_fkbitc.png",
      // ✅ FIX 2: Added priceRange to satisfy the 'priceRange' warning
      priceRange: "₹₹",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Periyar Colony",
        addressLocality: "Tirupur",
        addressRegion: "Tamil Nadu",
        postalCode: "641652",
        addressCountry: "IN",
      },
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Smartphone Restorations Catalog",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Laser Screen & Glass Replacement",
            description:
              "Precision laser separation preserving 100% factory OLED panel & True Tone.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Motherboard Chip-Level & IC Repair",
            description:
              "Micro-soldering and BGA reballing for dead and water-damaged boards.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Certified Battery Replacement",
            description:
              "Fresh cycle OEM lithium polymer cells with 90-day replacement warranty.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Water & Liquid Damage Restoration",
            description:
              "Ultrasonic chemical de-oxidation prioritizing zero data loss.",
          },
        },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
      />
      <ServicesClient />
    </>
  );
}
