/**
 * Single source of truth for brand details and contact links.
 */
export const site = {
  name: "Uriel Cuisine",
  tagline: "A Taste of Haven",
  motto: "Cooked with Passion, Served with Love",
  location: "Plot 23, Block 2A, Golden City Estate, Petedo, Agbara, Ogun State",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Golden City Estate, Petedo, Agbara, Ogun State, Nigeria"),
  chef: {
    shortName: "Chef Uriel",
    fullName: "Chef Akoje Mary Ukamaka Uriel",
  },
  contact: {
    phone: "+2348131281757",
    phoneDisplay: "+234 813 128 1757",
    whatsappNumber: "2348131281757",
    whatsappCatalog: "https://wa.me/c/2348131281757",
    email: "havenintl@outlook.com",
  },
  /** Only networks listed here are shown. Add Instagram/Facebook when available. */
  socials: [
    // Handles from the brand foundation sheet (@urielcuisine).
    { network: "instagram", label: "Instagram", handle: "@urielcuisine", url: "https://www.instagram.com/urielcuisine" },
    { network: "facebook", label: "Facebook", handle: "@urielcuisine", url: "https://www.facebook.com/urielcuisine" },
    { network: "threads", label: "Threads", handle: "@urielcuisine", url: "https://www.threads.com/@urielcuisine" },
    // TikTok handle from the menu flyer ("Urielcuisine"); URL not yet confirmed.
    { network: "tiktok", label: "TikTok", handle: "@urielcuisine", url: "https://www.tiktok.com/@urielcuisine" },
  ] as { network: "threads" | "instagram" | "facebook" | "tiktok"; label: string; handle: string; url: string }[],
} as const;

/** Builds a wa.me chat link with an optional prefilled message. */
export function whatsappLink(message = "Hello Uriel Cuisine! I'd like to place an order.") {
  return `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { href: "/", label: "Home" },
  { href: "/our-story", label: "Our Story" },
  { href: "/menu", label: "Menu" },
  { href: "/meal-plans", label: "Meal Plans" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
] as const;
