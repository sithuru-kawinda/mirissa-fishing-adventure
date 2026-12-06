import { site } from "@/lib/site";
import type { FishingPackage } from "@/types";

const abs = (path: string) => (path.startsWith("http") ? path : `${site.url}${path}`);

/** Site-wide business entity (shown in Google's local/knowledge results). */
export function businessJsonLd() {
  const sameAs = site.social.map((s) => s.href).filter((h) => h !== "#");
  return {
    "@context": "https://schema.org",
    "@type": ["TravelAgency", "LocalBusiness"],
    "@id": `${site.url}/#business`,
    name: site.name,
    description: site.description,
    url: site.url,
    image: abs("/opengraph-image.jpg"),
    logo: abs("/logo-transparent.webp"),
    telephone: site.contact.phone,
    email: site.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "04 Thappawatta Road",
      addressLocality: "Mirissa",
      postalCode: "81740",
      addressCountry: "LK",
    },
    geo: { "@type": "GeoCoordinates", latitude: 5.9373552, longitude: 80.4798984 },
    areaServed: "Mirissa, Sri Lanka",
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function packageJsonLd(pkg: FishingPackage) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: pkg.name,
    description: pkg.description,
    image: abs(pkg.image),
    url: abs(`/packages/${pkg.slug}`),
    brand: { "@type": "Brand", name: site.name },
    ...(pkg.price
      ? {
          offers: {
            "@type": "Offer",
            price: pkg.price.amount,
            priceCurrency: pkg.price.currency,
            availability: "https://schema.org/InStock",
            url: abs(`/packages/${pkg.slug}`),
            seller: { "@id": `${site.url}/#business` },
          },
        }
      : {}),
  };
}
