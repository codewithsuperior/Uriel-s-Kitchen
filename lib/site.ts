/**
 * Single source of truth for brand details and contact links.
 * TODO(client): replace every placeholder marked below with real details.
 */
export const site = {
  name: "Uriel Cuisine",
  tagline: "A Taste of Haven",
  motto: "Cooked with Passion, Served with Love",
  // TODO(client): confirm address / service area
  location: "Agbara, Ogun State, Nigeria",
  chef: {
    shortName: "Chef Uriel",
    fullName: "Chef Akoje Mary Ukamaka Uriel",
  },
  contact: {
    // TODO(client): real phone number in international format, e.g. "+2348000000000"
    phone: "+2340000000000",
    phoneDisplay: "[Your Number]",
    // TODO(client): WhatsApp number in international format without "+" or spaces
    whatsappNumber: "2340000000000",
    // TODO(client): real email address
    email: "hello@urielcuisine.com",
    // TODO(client): real social profile URLs and handles
    instagram: "https://instagram.com/",
    instagramHandle: "@urielcuisine",
    facebook: "https://facebook.com/",
    facebookName: "Uriel Cuisine",
  },
} as const;

/** Builds a wa.me link with an optional prefilled message. */
export function whatsappLink(message = "Hello Uriel Cuisine! I'd like to place an order.") {
  return `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { href: "/", label: "Home" },
  { href: "/our-story", label: "Our Story" },
  { href: "/menu", label: "Menu" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
] as const;
