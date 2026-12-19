import AboutClient from "./AboutClient";

// 🟢 1. Next.js 14/15 App Router SEO Metadata
export const metadata = {
  title: "About Phonix Mobile | Best Mobile Service Lab in Tiruppur",
  description:
    "Trusted in Tiruppur since 2016 with 50,000+ phones repaired. Certified chip-level lab, genuine OEM spares & 90-day warranty in Periyar Colony, Tirupur!",
  keywords: [
    "About Phonix Mobile",
    "Best Mobile Service Center Tiruppur",
    "Mobile Service Center Tirupur",
    "iPhone Repair Specialist Tiruppur",
    "Motherboard Repair Lab Tiruppur",
    "Periyar Colony Mobile Repair",
    "Genuine Mobile Spare Parts Tiruppur",
    "Best Mobile Shop in Tiruppur",
  ],
  alternates: {
    canonical: "https://www.phonixmobile.store/about",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "About Phonix Mobile | Best Mobile Service Lab in Tiruppur",
    description:
      "Trusted in Tiruppur since 2016 with 50,000+ phones repaired. Certified chip-level lab, genuine OEM spares & 90-day warranty.",
    url: "https://www.phonixmobile.store/about",
    siteName: "Phonix Mobile",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "https://res.cloudinary.com/dujuxbpv3/image/upload/v1790317185/ChatGPT_Image_Sep_25_2026_11_49_04_AM_fkbitc.png",
        width: 1200,
        height: 630,
        alt: "Phonix Mobile Diagnostic Workshop Tiruppur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Phonix Mobile | Best Mobile Service Lab in Tiruppur",
    description:
      "50,000+ phones repaired since 2016. Precision laser screen separation, IC rework & OEM spares with 90-day warranty in Tiruppur.",
    images: [
      "https://res.cloudinary.com/dujuxbpv3/image/upload/v1790317185/ChatGPT_Image_Sep_25_2026_11_49_04_AM_fkbitc.png",
    ],
  },
};

export default function AboutPage() {
  // 🟢 2. Schema.org JSON-LD Structured Data for AboutPage & LocalBusiness
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Phonix Mobile",
    url: "https://www.phonixmobile.store/about",
    description:
      "Phonix Mobile has been providing certified chip-level mobile restorations and original accessories in Tirupur since 2016.",
    mainEntity: {
      "@type": "LocalBusiness",
      name: "Phonix Mobile - Service & Accessories",
      url: "https://www.phonixmobile.store",
      logo: "https://res.cloudinary.com/dujuxbpv3/image/upload/v1790317185/ChatGPT_Image_Sep_25_2026_11_49_04_AM_fkbitc.png",
      image:
        "https://res.cloudinary.com/dujuxbpv3/image/upload/v1790317185/ChatGPT_Image_Sep_25_2026_11_49_04_AM_fkbitc.png",
      telephone: "+917502634924",
      priceRange: "₹₹",
      foundingDate: "2016",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Periyar Colony",
        addressLocality: "Tirupur",
        addressRegion: "Tamil Nadu",
        postalCode: "641652",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 11.1085,
        longitude: 77.3411,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "09:30",
          closes: "21:30",
        },
      ],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "1250",
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <AboutClient />
    </>
  );
}
