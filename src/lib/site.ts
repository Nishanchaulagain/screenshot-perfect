/**
 * Verified business details for Udan View Café.
 * Source: the café's official Facebook page. Add nothing here that the café has not confirmed.
 */
export const site = {
  name: "Udan View Café",
  tagline: "Taste the View",
  motto: "Eat well, live well",
  established: "2025",
  locality: "Gothatar",
  city: "Kathmandu, Nepal",
  phoneDisplay: "+977 970-0175006",
  phoneHref: "tel:+9779700175006",
  whatsappNumber: "9779700175006",
  email: "udanviewcafe@gmail.com",
  facebook: "https://www.facebook.com/profile.php?id=61584320616615",
  facebookReviews: "https://www.facebook.com/profile.php?id=61584320616615&sk=reviews",
  /** Opening hours are not published yet; leave null until the café confirms them. */
  hours: null as string | null,
  mapQuery: "Udan View Café, Gothatar, Kathmandu, Nepal",
} as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=15&output=embed`;
export const mapDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;
