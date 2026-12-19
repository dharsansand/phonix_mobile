import { Suspense } from "react";
import ServiceDetailClient from "./ServiceDetailClient";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://phonix-mobile-8iv4.onrender.com/api";

// 🟢 Helper function to fetch data (Used by both Metadata and Page)
// Next.js automatically deduplicates these requests, so it's efficient.
async function getServiceData(slug) {
  try {
    const res = await fetch(`${API_BASE_URL}/service/${slug}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.data || data || null;
  } catch (error) {
    console.error("Error fetching service data:", error);
    return null;
  }
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const rawSlug = resolvedParams?.slug || "";
  const slug = decodeURIComponent(rawSlug);

  const service = await getServiceData(slug);

  if (!service) {
    return {
      title: "Service Not Found | Phonix Mobile Tiruppur",
      description: "The requested mobile repair service could not be found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const canonicalUrl = `https://www.phonixmobile.store/services/${encodeURIComponent(slug)}`;
  const metaTitle =
    service.meta_title ||
    `${service.title} in Tiruppur | Phonix Mobile`;
  const metaDesc =
    service.meta_description ||
    `Get certified ${service.title} for ${service.device || "all smartphones"} at Phonix Mobile, Tiruppur. ${service.turnaround || "Fast turnaround"} & ${service.warranty || "90-day warranty"}. Call +91 7502634924!`;
  const primaryImg =
    service.afterImg ||
    "https://res.cloudinary.com/dujuxbpv3/image/upload/v1790317185/ChatGPT_Image_Sep_25_2026_11_49_04_AM_fkbitc.png";

  return {
    title: metaTitle,
    description: metaDesc,
    keywords:
      service.meta_keywords ||
      `${service.title}, ${service.device || "Mobile"} repair Tiruppur, Tirupur mobile service, Phonix Mobile`,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: metaTitle,
      description: metaDesc,
      url: canonicalUrl,
      siteName: "Phonix Mobile",
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: primaryImg,
          width: 1200,
          height: 630,
          alt: service.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDesc,
      images: [primaryImg],
    },
  };
}

export default async function Page({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;

  const service = await getServiceData(slug);

  // 🟢 1. Build Service Schema (Structured Data)
  const serviceSchema = service
    ? {
        "@context": "https://schema.org",
        "@type": "Service",
        name: service.title,
        description: service.desc?.replace(/<[^>]*>?/gm, "") || service.title,
        serviceType: "Mobile Phone Repair",
        provider: {
          "@type": "LocalBusiness",
          name: "PhonixMobile Service Center & CustmKart", // Match your Maps name
          url: "https://www.phonixmobile.store",
          telephone: "+917502634924",
          image:
            "https://res.cloudinary.com/dujuxbpv3/image/upload/v1790317185/ChatGPT_Image_Sep_25_2026_11_49_04_AM_fkbitc.png",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Periyar Colony",
            addressLocality: "Tirupur",
            addressRegion: "Tamil Nadu",
            postalCode: "641652",
            addressCountry: "IN",
          },
        },
        areaServed: {
          "@type": "City",
          name: "Tirupur",
        },
        // Adding details if they exist in your API
        offers: {
          "@type": "Offer",
          description: `Warranty: ${service.warranty || "Standard"}`,
          availability: "https://schema.org/InStock",
        },
        image:
          service.afterImg ||
          "https://res.cloudinary.com/dujuxbpv3/image/upload/v1790317185/ChatGPT_Image_Sep_25_2026_11_49_04_AM_fkbitc.png",
      }
    : null;

  return (
    <>
      {/* 🟢 2. Inject Schema into the Head */}
      {serviceSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
      )}

      <Suspense
        fallback={
          <div
            style={{
              padding: "8rem 2rem",
              textAlign: "center",
              color: "#00d2ff",
            }}
          >
            Loading Service Case...
          </div>
        }
      >
        <ServiceDetailClient slug={slug} />
      </Suspense>
    </>
  );
}
