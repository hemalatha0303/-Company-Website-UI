import { cityLine, company, streetAddress } from "@/lib/company";
import { services } from "@/lib/services";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: company.name,
    legalName: company.legalName,
    url: company.website,
    image: `${company.website}/images/crane.jpg`,
    telephone: company.phoneTel,
    email: company.email,
    foundingDate: company.incorporated,
    address: {
      "@type": "PostalAddress",
      streetAddress: streetAddress(),
      addressLocality: company.address.city,
      addressRegion: company.address.state,
      postalCode: company.address.pin,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: company.geo.lat,
      longitude: company.geo.lng,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:30",
      closes: "18:00",
    },
    areaServed: ["Hyderabad", "Telangana"],
    identifier: {
      "@type": "PropertyValue",
      name: "LLPIN",
      value: company.llpin,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Construction and fabrication",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.summary,
          url: `${company.website}/services/${service.slug}`,
        },
      })),
    },
    description: `${company.name} fabricates structural steel and builds pre-engineered buildings, industrial sheds, gates, and civil works from ${cityLine()}.`,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
