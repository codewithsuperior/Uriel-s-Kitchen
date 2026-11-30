/**
 * Site copy, kept as data so pages stay presentational.
 * Image paths point at /public/images. Leave `image` undefined to show a
 * styled placeholder; drop the real photo in and set the path to use it.
 */

export type ImageRef = { src?: string; alt: string };

export const hero = {
  intro:
    "Authentic Nigerian favourites, African flavours, and continental delights crafted with love and excellence.",
  image: { src: undefined, alt: "A beautifully arranged Nigerian meal on a luxury dining table" } as ImageRef,
};

export const experience = [
  {
    icon: "heart",
    title: "Crafted With Love",
    text: "Every meal is prepared with care, passion, and attention.",
  },
  {
    icon: "leaf",
    title: "Authentic Flavours",
    text: "Celebrating Nigerian heritage while embracing global cuisine.",
  },
  {
    icon: "sparkles",
    title: "Premium Experience",
    text: "Beautiful presentation from our kitchen to your table.",
  },
] as const;

export type MenuCategory = {
  slug: string;
  title: string;
  blurb: string;
  items: { name: string; image: ImageRef }[];
};

export const featuredMenu: MenuCategory[] = [
  {
    slug: "taste-of-nigeria",
    title: "Taste of Nigeria",
    blurb: "Cherished Igbo delicacies and Nigerian classics, made the way home tastes.",
    items: [
      { name: "Igbo Soups", image: { alt: "Traditional Igbo soup" } },
      { name: "Traditional Dishes", image: { alt: "Traditional Nigerian dish" } },
      { name: "Rice Dishes", image: { alt: "Nigerian rice dish" } },
      { name: "Swallows", image: { alt: "Swallow served with soup" } },
    ],
  },
  {
    slug: "continental",
    title: "Continental Favourites",
    blurb: "Thoughtfully crafted meals from different cuisines, finished with our signature touch.",
    items: [
      { name: "Pasta Dishes", image: { alt: "Plated pasta dish" } },
      { name: "Grilled Meals", image: { alt: "Grilled meal" } },
      { name: "Modern Cuisine", image: { alt: "Modern plated cuisine" } },
    ],
  },
  {
    slug: "signature-packages",
    title: "Signature Packages",
    blurb: "Elegant trays and boxes for celebrations, offices, and gifting.",
    items: [
      { name: "Event Trays", image: { alt: "Catering event trays" } },
      { name: "Premium Boxes", image: { alt: "Premium meal boxes" } },
      { name: "Corporate Meals", image: { alt: "Corporate meal packs" } },
    ],
  },
];

export const signatureMeals = [
  { title: "Traditional Igbo Delicacies", text: "Rich soups and heritage recipes passed down and perfected." },
  { title: "Nigerian Rice Dishes", text: "Jollof, fried rice, ofada and more, cooked with our own spice blends." },
  { title: "Soups & Swallows", text: "Hearty, comforting soups paired with your favourite swallow." },
  { title: "Continental Meals", text: "Pastas, grills and modern plates with a refined finish." },
  { title: "Special Occasion Meals", text: "Celebration-worthy dishes for the moments that matter." },
  { title: "Corporate Catering Packages", text: "Reliable, beautifully packed meals for teams and events." },
  { title: "Premium Home-Style Dining", text: "Private dining experiences with warmth and elegance." },
];

export const lunchPlan = {
  title: "Weekday Lunch Subscription",
  location: "Agbara",
  text: "For busy professionals in Agbara. We deliver fresh meals, homemade zobo, and fruit daily.",
  includes: ["A freshly prepared lunch", "Homemade zobo", "Fresh fruit"],
  schedule: "Monday to Friday",
};

export const homeServices = [
  { icon: "utensils", title: "Personal Meals", text: "For everyday enjoyment" },
  { icon: "party", title: "Events & Celebrations", text: "For unforgettable moments" },
  { icon: "building", title: "Corporate Catering", text: "For businesses and organisations" },
  { icon: "heart", title: "Premium Meal Plans", text: "For convenience and quality" },
] as const;

export const services = [
  {
    id: "everyday-meals",
    title: "Everyday Meals",
    text: "Delicious, freshly prepared meals for individuals and families who desire quality food without the stress of cooking.",
    list: [] as string[],
    cta: "Order a Meal",
    message: "Hello Uriel Cuisine! I'd like to order a meal.",
  },
  {
    id: "meal-plans",
    title: "Meal Plans",
    text: "Convenient weekly meal solutions designed for busy professionals and families, including our weekday lunch subscription in Agbara: fresh meals, homemade zobo, and fruit delivered daily.",
    list: ["Weekday lunch delivery in Agbara", "Fresh meals, homemade zobo & fruit", "Weekly plans for families"],
    cta: "Ask About Meal Plans",
    message: "Hello Uriel Cuisine! I'd like to know more about your meal plans.",
  },
  {
    id: "catering",
    title: "Event Catering & Hospitality",
    text: "Elegant food experiences, with warm and refined hospitality, for:",
    list: ["Birthdays", "Weddings", "Corporate events", "Celebrations", "Private gatherings"],
    cta: "Book Catering",
    message: "Hello Uriel Cuisine! I'd like to book catering for an event.",
  },
  {
    id: "private-dining",
    title: "African Fusion & Private Dining",
    text: "African fusion meals and intimate private dining, creating warm and refined culinary experiences. Available for booking and travel.",
    list: [] as string[],
    cta: "Book Private Dining",
    message: "Hello Uriel Cuisine! I'd like to book a private dining experience.",
  },
];

export const packaging: { label: string; image: ImageRef }[] = [
  { label: "Burgundy bags, gold logo", image: { alt: "Burgundy paper bag with gold Uriel Cuisine logo" } },
  { label: "Cream food boxes", image: { alt: "Cream food boxes" } },
  { label: "Appreciation cards", image: { alt: "Handwritten appreciation card" } },
  { label: "The chef's signature", image: { alt: "Chef Uriel's signature" } },
];

/**
 * TODO(client): replace with real customer reviews (with their permission).
 * Entries with `placeholder: true` render with a visible "sample" note.
 */
export const testimonials = [
  {
    quote: "Your customer's words will go here: what they loved about the food, the packaging and the care.",
    name: "Customer name",
    detail: "Agbara",
    placeholder: true,
  },
  {
    quote: "A second review, ideally from a catering or event client, describing the experience on the day.",
    name: "Customer name",
    detail: "Event client",
    placeholder: true,
  },
  {
    quote: "A third review, perhaps from a weekday lunch subscriber, about freshness, the zobo and reliability.",
    name: "Customer name",
    detail: "Lunch subscriber",
    placeholder: true,
  },
];

export const philosophy = [
  { title: "Food carries memories.", text: "Every meal should remind you of warmth, family, and belonging." },
  { title: "Quality matters.", text: "We carefully select ingredients and prepare every dish with attention to detail." },
  { title: "Love is the secret ingredient.", text: "Our meals are cooked with passion and served with genuine care." },
];

export const whyChoose = [
  "A variety of delicious flavours",
  "Premium presentation",
  "Freshly prepared meals",
  "Attention to detail",
  "Heartfelt customer experience",
  "A taste of tradition with a modern touch",
];
