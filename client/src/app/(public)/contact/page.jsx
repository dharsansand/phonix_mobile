import ContactClient from "./ContactClient";

// 🟢 1. Next.js App Router SEO Metadata
export const metadata = {
  title: "Contact Phonix Mobile Tiruppur | Call or Book a Repair",
  description:
    "Need fast mobile repair in Tiruppur? Visit Phonix Mobile, Periyar Colony (9:30 AM–9:30 PM) or call +91 7502634924 for an instant free repair estimate!",
  keywords: [
    "Contact Phonix Mobile",
    "Mobile Service Center Tiruppur Address",
    "Mobile Service Center Tirupur Phone Number",
    "Periyar Colony Mobile Shop",
    "iPhone Repair Contact Tiruppur",
    "WhatsApp Mobile Repair Estimate Tiruppur",
  ],
  alternates: {
    canonical: "https://www.phonixmobile.store/contact",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Contact Phonix Mobile Tiruppur | Call or Book a Repair",
    description:
      "Visit our mobile repair lab in Periyar Colony, Tirupur or get an instant free estimate on WhatsApp: +91 7502634924.",
    url: "https://www.phonixmobile.store/contact",
    siteName: "Phonix Mobile",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "https://res.cloudinary.com/dujuxbpv3/image/upload/v1790317185/ChatGPT_Image_Sep_25_2026_11_49_04_AM_fkbitc.png",
        width: 1200,
        height: 630,
        alt: "Contact Phonix Mobile Tiruppur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Phonix Mobile Tiruppur | Call or Book a Repair",
    description:
      "Open daily 9:30 AM–9:30 PM in Periyar Colony, Tirupur. Call +91 7502634924 for instant mobile repair quotes.",
    images: [
      "https://res.cloudinary.com/dujuxbpv3/image/upload/v1790317185/ChatGPT_Image_Sep_25_2026_11_49_04_AM_fkbitc.png",
    ],
  },
};

export default function ContactPage() {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact PhonixMobile Service Center & CustmKart",
    url: "https://www.phonixmobile.store/contact",
    description:
      "Get instant repair estimates or visit our service center in Tirupur. Contact Phonix Mobile for expert smartphone repairs and premium accessories.",
    mainEntity: {
      "@type": "LocalBusiness",

      name: "PhonixMobile Service Center & CustmKart",
      url: "https://www.phonixmobile.store",

      sameAs: [
        "https://www.google.com/maps/place/PhonixMobile+Service+Center+%26+CustmKart/data=!4m2!3m1!1s0x0:0x79a903323868fdeb",
      ],
      telephone: "+917502634924",
      email: "custmkartphonixmobile@gmail.com",

      image:
        "https://res.cloudinary.com/dujuxbpv3/image/upload/v1790317185/ChatGPT_Image_Sep_25_2026_11_49_04_AM_fkbitc.png",

      priceRange: "₹₹",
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
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <ContactClient />
    </>
  );
}
