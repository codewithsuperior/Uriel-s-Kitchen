/**
 * Site copy, kept as data so pages stay presentational.
 * Image paths point at /public/images. Leave `image` undefined to show a
 * styled placeholder; drop the real photo in and set the path to use it.
 */

export type ImageRef = { src?: string; alt: string };

export const hero = {
  intro:
    "Authentic Nigerian favourites and continental delights, crafted with love.",
  image: { src: undefined, alt: "A beautifully arranged Nigerian meal on a luxury dining table" } as ImageRef,
  /** Top-down dish photo for the spinning plate. Without `src`, a decorative charger plate shows. */
  plate: {
    src: "/images/dishes/curry-chicken-basmati.jpg",
    alt: "Golden chicken curry with carrots and bell peppers beside Basmati rice",
  } as ImageRef,
};

export const chef = {
  photo: "/images/chef-uriel.jpg",
  alt: "Chef Uriel smiling in her white Uriel Cuisine chef coat and burgundy apron",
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
      { name: "Igbo Soups", image: { src: "/images/dishes/oha-executive-blend.jpg", alt: "Oha soup loaded with offal" } },
      { name: "Traditional Dishes", image: { src: "/images/dishes/delta-banga-stew.jpg", alt: "Delta Banga Stew with goat meat" } },
      { name: "Rice Dishes", image: { src: "/images/dishes/steamed-rice.jpg", alt: "Fluffy steamed white rice" } },
      { name: "Swallows", image: { src: "/images/dishes/pounded-yam-cropped.jpg", alt: "Smooth pounded yam" } },
    ],
  },
  {
    slug: "continental",
    title: "Continental Favourites",
    blurb: "Thoughtfully crafted meals from different cuisines, finished with our signature touch.",
    items: [
      { name: "Pasta Dishes", image: { src: "/images/dishes/spaghetti-bolognese.jpg", alt: "Spaghetti Bolognese with minced-meat sauce" } },
      { name: "Grilled Meals", image: { src: "/images/dishes/grilled-croaker.jpg", alt: "Spiced whole grilled Croaker fish" } },
      {
        name: "Modern Cuisine",
        image: {
          src: "/images/dishes/premium-potato-salad.jpg",
          alt: "Creamy potato salad with diced potatoes, carrots, green peas, chicken franks and egg in a wooden bowl",
        },
      },
    ],
  },
  {
    slug: "signature-packages",
    title: "Signature Packages",
    blurb: "Elegant trays and boxes for celebrations, offices, and gifting.",
    items: [
      {
        name: "Event Trays",
        image: {
          src: "/images/dishes/event-trays-buffet.jpg",
          alt: "Buffet table set with covered stainless-steel chafing dishes, stacks of plates and cutlery",
        },
      },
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
  text: "Weekday lunch for busy professionals in Agbara: fresh meals delivered around 12 noon, Monday to Friday, with drinks and fruit on our Standard and Elite packages.",
  includes: ["A freshly prepared lunch", "Water with every meal", "Drinks & fruit on higher packages"],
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
    image: "/images/dishes/porridge-yam-hotpot.jpg",
    title: "Everyday Meals",
    text: "Delicious, freshly prepared meals for individuals and families who desire quality food without the stress of cooking.",
    list: [] as string[],
    cta: "Order a Meal",
    message: "Hello Uriel Cuisine! I'd like to order a meal.",
  },
  {
    id: "meal-plans",
    image: "/images/dishes/delta-banga-stew.jpg",
    title: "Meal Plans",
    text: "Our weekday food subscription takes lunch off your to-do list: five freshly prepared meals, Monday to Friday, delivered around 12 noon. Choose the Lite, Standard or Elite package and pay weekly or monthly.",
    list: ["Lite, Standard & Elite packages", "Delivered around 12 noon, Mon to Fri", "Weekly or monthly payment", "Weekend food bowls available separately"],
    cta: "Ask About Meal Plans",
    message: "Hello Uriel Cuisine! I'd like to know more about your meal plans.",
  },
  {
    id: "catering",
    image: "/images/dishes/grilled-croaker.jpg",
    title: "Event Catering & Hospitality",
    text: "Elegant food experiences, with warm and refined hospitality, for:",
    list: ["Birthdays", "Weddings", "Corporate events", "Celebrations", "Private gatherings"],
    cta: "Book Catering",
    message: "Hello Uriel Cuisine! I'd like to book catering for an event.",
  },
  {
    id: "private-dining",
    image: "/images/dishes/oha-executive-blend.jpg",
    title: "African Fusion & Private Dining",
    text: "African fusion meals and intimate private dining, creating warm and refined culinary experiences. Available for booking and travel.",
    list: [] as string[],
    cta: "Book Private Dining",
    message: "Hello Uriel Cuisine! I'd like to book a private dining experience.",
  },
  {
    id: "desserts-drinks",
    image: undefined as string | undefined,
    title: "Cakes, Small Chops, Desserts & Drinks",
    text: "Professionally trained in baking, pastries, desserts and drinks, we bring the finishing touches to your celebrations and events.",
    list: ["Celebration cakes & cupcakes", "Small chops platters", "Parfaits, yoghurts & ice cream", "Zobo, Chapman, smoothies & mocktails", "Barbecue & grills"],
    cta: "Order Treats & Drinks",
    message: "Hello Uriel Cuisine! I'd like to order cakes, small chops, desserts or drinks.",
  },
];

export const packaging: { label: string; image: ImageRef }[] = [
  { label: "Burgundy bags, gold logo", image: { alt: "Burgundy paper bag with gold Uriel Cuisine logo" } },
  { label: "Cream food boxes", image: { alt: "Cream food boxes" } },
  { label: "Appreciation cards", image: { alt: "Handwritten appreciation card" } },
  { label: "The chef's signature", image: { alt: "Chef Uriel's signature" } },
];

/** Real customer reviews, shared by Chef Uriel. */
export const testimonials: { quote: string; name: string; detail?: string }[] = [
  {
    quote: "Honestly, on both occasions I ate your food it was so nice. You supposed organise master class for people. You have mastered the art of making smokey jollof rice, just stick to it and don't change it.",
    name: "Funmi",
  },
  {
    quote: "The food was hum 😋 superb 👌 I enjoyed every taste. The process was lovely. In fact, to be candid, I have never met someone with the kind of culinary skills you showcased. I had to take the Gen Z rice home to my aunt to taste 😋.",
    name: "Mercy",
  },
  {
    quote: "Omo, I really enjoyed the meal. It was fresh, and very tasty. The portion was satisfying, and everything was neatly packaged. I'll definitely be ordering again and would recommend it to anyone looking for good homemade food.",
    name: "Linda",
  },
  {
    quote: "I received my order, and I must commend you on the exceptional quality. The taste exceeded my expectations and delivered exactly the authentic party jollof rice experience I was hoping for. Thank you for your excellent service. Please keep up the outstanding work.",
    name: "Martin",
  },
  {
    quote: "Hi, Chef Uriel. I've eaten at a lot of places, but your food feels like home. The flavours are rich, everything is cooked to perfection, and the hospitality is top tier. Thank you for putting so much heart into every plate. I'll definitely come again!!",
    name: "Korede",
  },
  {
    quote: "Your food will always be the first for me, it tastes like home. I'll always come back for more. I like that you have a good plan and how to execute it for the business. You have a clear strategy. That's great. But in all, you are a great cook 🤍",
    name: "Pablo",
  },
  {
    quote: "The meals were top notch, too continental and very neatly cooked. Very satisfying.",
    name: "Coach Malcolm",
  },
  {
    quote: "Chef Uriel, what did you put in your coleslaw ooo! Jokes aside, I have never tasted a coleslaw this sweet and to be truthful, I feel like it shouldn't finish. Please I'd like to order a bigger size by the weekend.",
    name: "Mrs. Uche",
  },
  {
    quote: "From the smokey jollof, to the soup, down to the stew, I dough cap for you. Chef Uriel, you outdid yourself. Thank you for serving us good food 🫠",
    name: "Raiment by firstladie",
  },
  {
    quote: "That jollof was so on point... For the quantity you made, it tasted rich and homemade.",
    name: "Cynthia Emili",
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

/* ---------- Brand foundation ---------- */

export const brandLine = "Serving Health. Sharing Love. Inspiring Hope.";
export const brandSignoff = ["Serving Health,", "Sharing Love &", "Inspiring Hope."];
export const brandBadge = ["Made with love", "Served with purpose"];

export const vision =
  "To become the world's most trusted purpose-driven culinary brand, transforming lives through healthy, exceptional meals that nourish the body, inspire the soul, and bring people together in love, one table, one family, and one community at a time.";

export const mission =
  "At Uriel Cuisine, our mission is to promote good health through wholesome, intentionally prepared meals made with excellence and divine guidance. We create nourishing food experiences that inspire wellness, joy, and bring people together in love.";

export const purpose =
  "To nourish lives, inspire healthier living, and strengthen relationships by serving exceptional meals prepared with love, excellence, and divine guidance.";

export const brandPhilosophy = [
  "We believe that food is one of God's greatest gifts to humanity. It has the power to heal, nourish, comfort, celebrate, and unite people across cultures and generations.",
  "At Uriel Cuisine, cooking is not merely a profession, it is a calling. Every recipe is thoughtfully crafted, every ingredient carefully selected, and every meal prepared with excellence, integrity, and compassion. We seek God's wisdom in what we create because we believe true nourishment begins with purpose.",
  "Our goal is to enrich lives by serving meals that promote health, restore strength, and create lasting memories around the table.",
];

export const coreValues = [
  { icon: "sunrise", title: "Divine Guidance", text: "We seek God's wisdom in every decision, ensuring that our work reflects integrity, purpose, and compassion." },
  { icon: "star", title: "Excellence", text: "We pursue the highest standards in food quality, presentation, hygiene, and customer service." },
  { icon: "heartPulse", title: "Health & Wellness", text: "We are committed to preparing balanced, wholesome meals using quality ingredients that support healthier living." },
  { icon: "handHeart", title: "Love & Hospitality", text: "Every customer is welcomed with warmth, respect, and genuine care, making each meal a memorable experience." },
  { icon: "shield", title: "Integrity", text: "We are honest, transparent, and accountable in every interaction with our customers, partners, and employees." },
  { icon: "lightbulb", title: "Innovation", text: "We continually refine our recipes, services, and processes to exceed customer expectations." },
  { icon: "users", title: "Community", text: "We believe meals create meaningful connections and strengthen families, friendships, workplaces, and communities." },
] as const;

export const promise = {
  intro: "Every meal from Uriel Cuisine is intentionally prepared to be:",
  points: [
    "Fresh",
    "Healthy",
    "Hygienic",
    "Beautifully presented",
    "Rich in authentic flavour",
    "Delivered with care",
    "Worthy of your trust",
  ],
};

export const manifesto = {
  beliefs: [
    "We believe food is more than nourishment, it is an expression of love, a source of healing, and a bridge that brings people together.",
    "We believe every meal should be prepared with care, every ingredient chosen with purpose, and every customer served with dignity.",
    "We refuse to compromise on quality because excellence honors both our customers and our calling.",
    "We choose freshness over shortcuts, integrity over convenience, and service over self-interest.",
    "Whether serving a family at home, a busy professional, or a corporate team, we strive to create moments that remind people they are valued.",
  ],
  closing: [
    "At Uriel Cuisine, we do more than cook.",
    "We nourish. We serve. We bring people together.",
    "This is our purpose. This is our promise.",
    "This is A Taste of Haven.",
  ],
};

/* ---------- Menu & subscriptions (from the Uriel Cuisine menu flyer) ---------- */

export type FoodBowl = {
  id: string;
  icon: "soup" | "stew" | "rice" | "comfort" | "healthy" | "cake" | "iceCream" | "drink" | "grill";
  title: string;
  items: string[];
  extraLabel?: string;
  extras?: string[];
};

export const foodBowls: FoodBowl[] = [
  {
    id: "soup-bowls",
    icon: "soup",
    title: "Soup Bowls",
    items: [
      "Egusi Soup",
      "Ogbono Soup",
      "Afang Soup",
      "Oha Soup",
      "Banga Soup",
      "Bitterleaf Soup",
      "Vegetable Soup",
      "Fisherman's Soup",
      "Okra Soup",
      "White Soup (Ofe Nsala)",
    ],
    extraLabel: "Served with",
    extras: ["Pounded Yam", "Eba", "Semovita", "Wheat", "Fufu", "Amala"],
  },
  {
    id: "stew-bowls",
    icon: "stew",
    title: "Stew Bowls",
    items: [
      "Tomato Beef Stew",
      "Chicken Stew",
      "Turkey Stew",
      "Assorted Meat Stew",
      "Goat Meat Stew",
      "Ayamase (Designer Stew)",
      "Banga Stew",
      "Native Palm Oil Stew",
    ],
    extraLabel: "Served with",
    extras: ["White Rice", "Yam", "Plantain", "Boiled Potatoes"],
  },
  {
    id: "rice-bowls",
    icon: "rice",
    title: "Rice Bowls",
    items: [
      "Classic Jollof Rice",
      "Party Jollof Rice",
      "Fried Rice",
      "Coconut Rice",
      "Native Rice",
      "Ofada Rice & Ayamase",
      "Basmati Rice with Pepper Sauce",
      "Seafood Rice",
      "Vegetable Rice",
    ],
    extraLabel: "Add-ons",
    extras: ["Grilled Chicken", "Peppered Turkey", "Beef", "Goat Meat", "Fish", "Prawns", "Boiled Egg", "Plantain"],
  },
  {
    id: "comfort-bowls",
    icon: "comfort",
    title: "Comfort Bowls",
    items: [
      "Yam Porridge (Asaro)",
      "Beans Porridge",
      "Porridge Plantain",
      "Ofada Sauce Bowl",
      "Ewa Agoyin",
      "Spaghetti Stir Fry",
      "Noodles Special",
    ],
  },
  {
    id: "healthy-bowls",
    icon: "healthy",
    title: "Healthy Bowls",
    items: ["Grilled Chicken Salad Bowl", "Quinoa & Vegetable Bowl", "Brown Rice Bowl", "Protein Bowl", "Fresh Fruit Bowl"],
  },
];

/* ---------- Uriel Cuisine Food Subscription (from the subscription document) ---------- */

export const subscriptionIntro = {
  headline: "Your Weekday Meals, Thoughtfully Handled.",
  paragraphs: [
    "At Uriel Cuisine, we have created three subscription categories to accommodate different budgets, appetites and lifestyle preferences.",
    "Each package offers five days of weekday meal delivery, Monday to Friday, with a different meal thoughtfully prepared for each day.",
    "However, what distinguishes the packages goes beyond the meals. From the accompanying refreshments to the packaging and overall presentation, each subscription category offers a different experience.",
  ],
};

export type SubscriptionPlan = {
  id: "lite" | "standard" | "elite";
  name: string;
  price: number;
  slogan: string;
  summary: string;
  includes: string[];
  experience: string;
  idealFor: string;
  tone: "forest" | "burgundy" | "gold";
  badge?: string;
};

export const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: "lite",
    name: "Lite",
    price: 25000,
    slogan: "Simple. Convenient. Satisfying.",
    summary:
      "Designed for individuals who want to enjoy the convenience of having their weekday lunch taken care of without stretching their budget.",
    includes: [
      "Five freshly prepared weekday meals, Monday to Friday",
      "A different meal every day",
      "Standard meal portions",
      "A bottle of water with each meal",
      "Light package-specific food packaging",
      "Daily delivery around 12 noon",
    ],
    experience:
      "A straightforward, convenient and satisfying lunch arrangement for people who want to eat well without worrying about sourcing their daily meals.",
    idealFor:
      "Students, young professionals, individuals living alone, entrepreneurs and anyone seeking an affordable weekday meal solution.",
    tone: "forest",
  },
  {
    id: "standard",
    name: "Standard",
    price: 40000,
    slogan: "More variety. More satisfaction. More convenience.",
    summary:
      "Designed for subscribers who desire a more enhanced everyday meal experience, with more generous portions and additional refreshments.",
    includes: [
      "Five freshly prepared weekday meals, Monday to Friday",
      "A different meal every day",
      "Enhanced meal portions",
      "A bottle of water with each meal",
      "An additional drink with each meal",
      "Standard package-specific food packaging",
      "Daily delivery around 12 noon",
    ],
    experience:
      "An enhanced lunch experience that combines satisfying meals with additional refreshments and a more elevated presentation.",
    idealFor:
      "Busy professionals, working parents, business owners and individuals who appreciate more generous meals and additional value.",
    tone: "burgundy",
  },
  {
    id: "elite",
    name: "Elite",
    price: 80000,
    slogan: "Premium nourishment. Elevated presentation. Exceptional convenience.",
    summary:
      "Our premium weekday meal subscription, going beyond everyday lunch with additional refreshments, fruits and premium packaging.",
    includes: [
      "Five freshly prepared weekday meals, Monday to Friday",
      "A different meal every day",
      "Premium and more generous meal portions",
      "A bottle of water with each meal",
      "An additional drink with each meal",
      "A fruit serving with each meal",
      "Premium Elite-specific food packaging",
      "A gratitude card",
      "A next-day meal update card",
      "Daily delivery around 12 noon",
    ],
    experience:
      "A thoughtfully assembled meal experience that brings together delicious food, refreshments, fruit and premium presentation. Every delivery is designed to feel like a complete and considered food experience.",
    idealFor:
      "Executives, senior professionals, entrepreneurs, individuals with demanding lifestyles and customers who appreciate premium food, thoughtful presentation and convenience.",
    tone: "gold",
    badge: "Premium",
  },
];

/** Comparison rows: `true` = included, `false` = not included, string = the plan's specific value. */
export const planComparison: { label: string; values: [boolean | string, boolean | string, boolean | string] }[] = [
  { label: "Five weekday meals, Monday to Friday", values: [true, true, true] },
  { label: "A different meal every day", values: [true, true, true] },
  { label: "Meal portions", values: ["Standard", "Enhanced", "Premium & more generous"] },
  { label: "Bottle of water with each meal", values: [true, true, true] },
  { label: "Additional drink with each meal", values: [false, true, true] },
  { label: "Fruit serving with each meal", values: [false, false, true] },
  { label: "Food packaging", values: ["Light", "Standard", "Premium Elite"] },
  { label: "Gratitude card", values: [false, false, true] },
  { label: "Next-day meal update card", values: [false, false, true] },
  { label: "Daily delivery around 12 noon", values: [true, true, true] },
];

export const paymentOptions = {
  options: [
    {
      title: "Weekly Subscription",
      text: "Payment is made before the beginning of each subscription week. Pay before the weekend, and deliveries commence on Monday.",
    },
    {
      title: "Monthly Subscription",
      text: "Pay for your agreed monthly subscription period upfront, eliminating the need for weekly renewals.",
    },
  ],
  note: "Regardless of the payment arrangement selected, weekday meals are delivered from Monday to Friday, around 12 noon.",
};

export const weekendBowls = {
  title: "The Weekend Food Bowls",
  eyebrow: "An additional offering",
  paragraphs: [
    "We understand that the need for convenient meals does not end on Friday. That is why we also offer specially prepared weekend food bowls for subscribers who would like to extend their convenience into Saturday and Sunday.",
    "Weekend food bowls are a separate offering and are not included in the weekly or monthly weekday subscription fees. They are available at separate prices, depending on the selected bowl, meal combination and portion size.",
    "Keep your weekday subscription and independently order weekend bowls whenever you need them.",
  ],
};

export const subscriptionPromise = {
  paragraphs: [
    "We believe your time is valuable, and eating well should not become another task competing for your attention.",
    "Our food subscription service is designed to remove the daily stress of deciding what to eat, searching for lunch or interrupting your schedule to source a satisfying meal.",
    "Whether you choose Lite, Standard or Elite, you can trust us to thoughtfully plan and prepare your weekday meals.",
  ],
  title: "You have a week to conquer.",
  closing: "Let us take lunch off your to-do list.",
};

export const trustPoints = [
  { icon: "leaf", label: "Fresh ingredients" },
  { icon: "shield", label: "Hygienic preparation" },
  { icon: "star", label: "Quality you can trust" },
  { icon: "heart", label: "Made with love" },
] as const;

export function naira(amount: number) {
  return `₦${amount.toLocaleString("en-NG")}`;
}

/** Weekdays monthly subscription menu: a 4-week rotation, Monday to Friday. */
export const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] as const;

export const monthlyRotation = [
  {
    week: 1,
    theme: "Comfort Nigerian Classic",
    icon: "stew",
    meals: [
      "Jollof Rice, Chicken & Coleslaw",
      "Agoyin Beans, Plantain & Fish",
      "Fried Rice, Moimoi & Turkey",
      "Yam Porridge & Boiled Fish",
      "Vegetable Soup, Semo & Chilled Zobo",
    ],
  },
  {
    week: 2,
    theme: "Family Favourite",
    icon: "heart",
    meals: [
      "Coconut Rice & Grilled Turkey",
      "White Rice & Banga Stew with Offal",
      "Jollof Spaghetti & Chicken",
      "Beans Porridge with Smoked Fish",
      "Afang Soup, Fufu & Goat Meat",
    ],
  },
  {
    week: 3,
    theme: "Regional Specialty",
    icon: "sunrise",
    meals: [
      "Native Jollof Rice with Goat Meat",
      "White Rice with Vegetable Sauce & Chicken",
      "Beans & Yam Porridge with Smoked Fish",
      "White Soup with Offal & Swallow",
      "Chicken Curry Sauce with Rice & Fried Plantain",
    ],
  },
  {
    week: 4,
    theme: "Chef's Special",
    icon: "crown",
    meals: [
      "Coconut Seafood Rice with Grilled Fish",
      "Pineapple Fried Rice & Peppered Goat Meat",
      "Creamy Peppered Chicken Sauce with Butter Rice",
      "Oha Soup with Offal & Swallow",
      "Suya Spiced Grilled Turkey & Smokey Jollof Rice",
    ],
  },
] as const;

/**
 * Photos for rotation meals, keyed by the exact meal name above. Meals without
 * a photo show a branded placeholder; add an entry here when a photo arrives.
 */
export const rotationPhotos: Partial<Record<string, { src: string; alt: string }>> = {
  "Agoyin Beans, Plantain & Fish": { src: "/images/dishes/agoyin-beans.jpg", alt: "Mashed Agoyin beans with palm oil sauce" },
  "Yam Porridge & Boiled Fish": { src: "/images/dishes/porridge-yam-hotpot.jpg", alt: "Herb-infused yam porridge" },
  "White Rice & Banga Stew with Offal": { src: "/images/dishes/delta-banga-stew.jpg", alt: "Banga stew in a black bowl" },
  "White Soup with Offal & Swallow": { src: "/images/dishes/ofe-nsala.jpg", alt: "White soup with assorted offal" },
  "Chicken Curry Sauce with Rice & Fried Plantain": {
    src: "/images/dishes/curry-chicken-basmati.jpg",
    alt: "Chicken curry sauce with rice",
  },
  "Pineapple Fried Rice & Peppered Goat Meat": {
    src: "/images/dishes/plate-top-down.jpg",
    alt: "Pineapple fried rice served in a pineapple",
  },
  "Oha Soup with Offal & Swallow": { src: "/images/dishes/oha-executive-blend.jpg", alt: "Oha soup with offal" },
  "Suya Spiced Grilled Turkey & Smokey Jollof Rice": {
    src: "/images/dishes/suya-turkey-jollof.jpg",
    alt: "Smoky jollof rice beside suya-spiced grilled meat",
  },
};

/* ---------- Chef Uriel's training & certifications ---------- */

export const certifications = [
  {
    institution: "My Food by Hilda, with Hilda Baci",
    award: "Certificate of Completion",
    course: "Record-Breaking Online Cooking Class",
    detail: "28 July to 1 September 2023",
    date: "September 2023",
    icon: "crown",
    featured: true,
  },
  {
    institution: "Cursa e-learning platform",
    award: "Certificate of Completion",
    course: "Basic Food Safety",
    detail: "Food safety and hygiene course",
    date: "May 2026",
    icon: "shield",
    featured: true,
  },
  {
    institution: "Osas Cakes, Pastries 'n' Event Mgt",
    award: "Certificate of Completion",
    course: "Advanced Cake Making, Pastries & Small Chops",
    detail: "Specialised course",
    date: "November 2021",
    icon: "star",
  },
  {
    institution: "Kotide Cakes and More",
    award: "Certificate of Achievement",
    course: "Baking & Food Catering Skills",
    detail: "Intensive training across 100+ recipes and ingredients",
    date: "September 2021",
    icon: "stew",
  },
  {
    institution: "Kotide Training World: Master of Desserts & Drinks",
    award: "Certificate of Achievement",
    course: "Smoothies, Yoghurts, Fruit Parfaits, Fruit Juice & Ice Cream",
    detail: "Intensive training across 70+ recipes and ingredients",
    date: "September 2021",
    icon: "healthy",
  },
  {
    institution: "Kotide Training World: Master of Desserts & Drinks",
    award: "Certificate of Achievement",
    course: "Cocktails, Mocktails, Milkshakes, Chapman, Barbecue Grills & Cupcakes",
    detail: "Intensive training across 50+ recipes and ingredients",
    date: "September 2021",
    icon: "comfort",
  },
] as const;

/* ---------- Desserts, drinks & small chops (from Chef Uriel's training) ---------- */

export const treats: FoodBowl[] = [
  {
    id: "cakes-small-chops",
    icon: "cake",
    title: "Cakes, Pastries & Small Chops",
    items: ["Celebration Cakes", "Cupcakes", "Pastries", "Small Chops Platters"],
    extraLabel: "Perfect for",
    extras: ["Birthdays", "Weddings", "Corporate events", "Gifting"],
  },
  {
    id: "desserts",
    icon: "iceCream",
    title: "Desserts",
    items: ["Fruit Parfaits", "Yoghurts", "Ice Cream", "Fresh Fruit Bowls"],
  },
  {
    id: "drinks",
    icon: "drink",
    title: "Drinks",
    items: [
      "Homemade Zobo",
      "Smoothies",
      "Fresh Fruit Juice",
      "Milkshakes",
      "Chapman",
      "Mocktails",
      "Cocktails",
    ],
    extraLabel: "Great for",
    extras: ["Events & parties", "Meal add-ons", "Private dining"],
  },
  {
    id: "grills",
    icon: "grill",
    title: "Barbecue & Grills",
    items: ["Barbecue Chicken", "Grilled Fish", "Suya-Spiced Grills", "Barbecue Platters"],
  },
];

/* ---------- Signature dishes (individually priced) ---------- */

export type Dish = {
  id: string;
  name: string;
  description: string;
  /** Leave out while the price is being confirmed; the card then says "Message us for price". */
  price?: number;
  /** Shown after the price, e.g. "per kg". */
  priceUnit?: string;
  /** Leave out until a photo is ready; the card then shows a branded placeholder. */
  image?: { src: string; alt: string };
  /** Optional accompaniment shown as a small inset photo. */
  side?: { label: string; src: string; alt: string; /** Zoom in to crop borders in the photo. */ zoom?: boolean };
};

/** Add new priced dishes here; each gets its own card and WhatsApp order button on the Menu page. */
export const dishes: Dish[] = [
  {
    id: "delta-banga-stew",
    name: "Delta Banga Stew & Steamed Rice",
    description:
      "Rich stew made from fresh palm fruit concentrate, infused with traditional Delta spices and aromatic Beletientien leaves, loaded with tender cuts of slow-cooked goat meat, stock fish and dry fish.",
    price: 25000,
    image: {
      src: "/images/dishes/delta-banga-stew.jpg",
      alt: "Delta Banga Stew with goat meat in a black serving bowl",
    },
    side: {
      label: "Served with steamed rice",
      src: "/images/dishes/steamed-rice.jpg",
      alt: "A dome of fluffy steamed white rice garnished with spring onions",
    },
  },
  {
    id: "porridge-yam-hotpot",
    name: "Porridge Yam Hotpot with Whole Grilled Croaker Fillet",
    description:
      "Rich, herb-infused white yam porridge slow-cooked with shredded smoked catfish, topped with a perfectly seasoned grilled Croaker fish fillet.",
    price: 15000,
    image: {
      src: "/images/dishes/porridge-yam-hotpot.jpg",
      alt: "Herb-infused yam porridge in a white bowl",
    },
    side: {
      label: "Topped with grilled Croaker fillet",
      src: "/images/dishes/grilled-croaker.jpg",
      alt: "Spiced whole grilled Croaker fish on a grill tray",
    },
  },
  {
    id: "supreme-oha-executive-blend",
    name: "The Supreme Oha Executive Blend & Soft Poundo",
    description:
      "Velvety Oha soup thickened with cocoyam, heavily loaded with offal, giant snails, and dried stockfish. Served with smooth pounded yam.",
    price: 20000,
    image: {
      src: "/images/dishes/oha-executive-blend.jpg",
      alt: "Oha soup with offal and oha leaves in a white oval dish",
    },
    side: {
      label: "Served with smooth pounded yam",
      src: "/images/dishes/pounded-yam.jpg",
      alt: "Smooth folded pounded yam on a black plate",
      zoom: true,
    },
  },
  {
    id: "gourmet-curry-basmati",
    name: "Gourmet Curry Sauce Blend with Aromatic Basmati Rice",
    description:
      "A velvety golden curry sauce loaded with tender, juicy pan-seared chicken breast slices, carrots, and bell peppers over a bed of steaming-hot Basmati rice.",
    price: 10000,
    image: {
      src: "/images/dishes/curry-chicken-basmati.jpg",
      alt: "Golden chicken curry with carrots and bell peppers beside scoops of Basmati rice in a dark bowl",
    },
  },
  {
    id: "royal-bitterleaf-soup",
    name: "Royal Bitterleaf Soup & Traditional Fufu",
    description:
      "Deeply traditional, perfectly washed rich Bitterleaf soup (Ofe Onugbu) cooked with stockfish, smoked fish, and tender beef. Served with smooth fufu.",
    price: 15000,
    image: {
      src: "/images/dishes/bitterleaf-soup.jpg",
      alt: "Rich Ofe Onugbu bitterleaf soup with stockfish, smoked fish and beef in a bowl",
    },
    side: {
      label: "Served with smooth fufu",
      src: "/images/dishes/fufu.jpg",
      alt: "Wrapped balls of smooth fufu on a wooden plate",
    },
  },
  {
    id: "assorted-offal-ofe-nsala",
    name: "Assorted Offal Ofe Nsala & Velvet Poundo",
    description:
      "An intensely aromatic, clear white soup made with offal, premium local herbs, and fresh spices. Served with a smooth, fluffy pounded yam.",
    price: 25000,
    image: {
      src: "/images/dishes/ofe-nsala.jpg",
      alt: "Ofe Nsala white soup loaded with assorted offal and fresh herbs in a bowl",
    },
    side: {
      label: "Served with velvet poundo",
      src: "/images/dishes/pounded-yam.jpg",
      alt: "Smooth folded pounded yam on a black plate",
      zoom: true,
    },
  },
  {
    id: "suya-turkey-smokey-jollof",
    name: "Suya Spiced Grilled Turkey & Smokey Jollof Rice",
    description:
      "Firewood-infused smoky Jollof rice served with a generous turkey quarter coated in premium, nutty Hausa Suya spice.",
    price: 15000,
    image: {
      src: "/images/dishes/suya-turkey-jollof.jpg",
      alt: "A tray of smoky jollof rice above a tray of suya-spiced grilled turkey",
    },
  },
  {
    id: "asun-smokey-jollof",
    name: "Asun Smokey Jollof",
    description:
      "Our signature smoky party Jollof rice, cooked with tender, peppery pieces of spicy grilled goat meat (Asun).",
    image: {
      src: "/images/dishes/asun-smokey-jollof.jpg",
      alt: "A foil tray of smoky jollof rice studded with pieces of peppered goat meat",
    },
  },
  {
    id: "ofada-rice-stew",
    name: "Ofada Rice & Assorted Ofada Stew",
    description:
      "Bleached-palm-oil tomato and pepper stew packed with diced offal (shaki, kpanmo) and boiled eggs, diced plantains, served with local Ofada rice wrapped in traditional leaves.",
    price: 15000,
    image: {
      src: "/images/dishes/ofada-rice-stew.jpg",
      alt: "Ofada rice on a leaf with offal stew, boiled egg and fried plantain",
    },
  },
  {
    id: "honey-glazed-agoyin-beans",
    name: "Honey Glazed Mashed Agoyin Beans with Peppered Croaker Fish",
    description:
      "Silky honey beans puree served with caramelized plantain strips, a premium peppered fish, and an aromatic dark palm oil reduction.",
    price: 15000,
    image: {
      src: "/images/dishes/agoyin-beans.jpg",
      alt: "Mashed honey beans topped with dark Agoyin palm oil sauce in a white bowl",
    },
    side: {
      label: "With caramelized plantain",
      src: "/images/dishes/fried-plantain.jpg",
      alt: "Golden caramelized plantain strips on a wooden tray",
    },
  },
  {
    id: "rich-egusi-soup-bowl",
    name: "Rich Egusi Soup Bowl with Assorted Protein",
    description:
      "A rich, generously portioned egusi soup bowl cooked in palm oil with leafy greens and a variety of proteins.",
    price: 30000,
    image: {
      src: "/images/dishes/egusi-soup-bowl.jpg",
      alt: "A large bowl of rich egusi soup with leafy greens and assorted protein",
    },
  },
  {
    id: "spaghetti-bolognese",
    name: "Spaghetti Bolognese",
    description:
      "Spaghetti pasta mixed in the Italian Bolognese sauce of minced meat and fresh vegetables to taste.",
    price: 15000,
    image: {
      src: "/images/dishes/spaghetti-bolognese.jpg",
      alt: "Spaghetti topped with a rich minced-meat Bolognese sauce, grated cheese and fresh herbs",
    },
  },
  {
    id: "jollof-spaghetti",
    name: "Jollof Spaghetti Pasta",
    description:
      "Well-cooked spaghetti mixed in a spiced-up sauce of blended tomatoes, garnished with bell peppers for flavour and taste.",
    price: 12000,
    image: {
      src: "/images/dishes/jollof-spaghetti.jpg",
      alt: "A forkful of jollof spaghetti lifted from a pan, tossed with strips of red and yellow bell pepper",
    },
  },
  {
    id: "yaji-beef-spaghetti",
    name: "Signature Yaji Spiced & Diced Beef Spaghetti",
    description:
      "A well-seasoned sauce of diced beef and yaji spice, tossed with spaghetti to release its full flavour and taste.",
    price: 18000,
    image: {
      src: "/images/dishes/yaji-beef-spaghetti-plated.jpg",
      alt: "Yaji-spiced beef spaghetti with strips of beef and red, yellow and green bell peppers on a black plate",
    },
  },
];

/* ---------- Grills & party packs (priced by weight or pack) ---------- */

/** Grilled and fried proteins, sold by the kilo or pack. Shown in their own section on the Menu page. */
export const grills: Dish[] = [
  {
    id: "suya-spice-grilled-drumsticks",
    name: "Suya Spice Grilled Drumsticks",
    description:
      "Chicken drumsticks coated in nutty Hausa Suya spice and grilled until smoky, golden and tender. Sold by the kilo, perfect for parties and family trays.",
    price: 20000,
    priceUnit: "per kg",
    image: {
      src: "/images/dishes/suya-drumsticks.jpg",
      alt: "A tray of suya-spiced grilled chicken drumsticks",
    },
  },
  {
    id: "fried-drumsticks",
    name: "Fried Drumsticks",
    description:
      "Well-seasoned chicken drumsticks, fried until crisp and golden outside and juicy inside. Sold by the kilo, perfect for parties and family trays.",
    price: 16000,
    priceUnit: "per kg",
    image: {
      src: "/images/dishes/fried-drumsticks.jpg",
      alt: "A pot full of crispy golden fried chicken drumsticks",
    },
  },
  {
    id: "soft-grilled-drumsticks",
    name: "Soft Grilled Drumsticks",
    description:
      "Tender, juicy chicken drumsticks, herb-seasoned and gently grilled to a golden glaze. Sold by the kilo, perfect for parties and family trays.",
    price: 18000,
    priceUnit: "per kg",
    image: {
      src: "/images/dishes/soft-grilled-drumsticks.jpg",
      alt: "Herb-seasoned soft grilled chicken drumsticks on a plate",
    },
  },
  {
    id: "peppered-old-layer-chicken",
    name: "Fried & Pepper-Dipped Old Layer Chicken",
    description:
      "A full old layer chicken, fried and dipped in a rich, spicy pepper sauce with sliced onions. Firm, flavourful and made for sharing.",
    price: 25000,
    priceUnit: "per chicken",
    image: {
      src: "/images/dishes/peppered-old-layer-chicken.jpg",
      alt: "Fried old layer chicken pieces coated in red pepper sauce and onions",
    },
  },
  {
    id: "pepper-glazed-chicken-wings",
    name: "Fried & Pepper Glazed Chicken Wings",
    description:
      "Crispy fried chicken wings tossed in a sticky, spicy pepper glaze. Sold by the kilo, perfect for parties and family trays.",
    price: 20000,
    priceUnit: "per kg",
    image: {
      src: "/images/dishes/pepper-glazed-wings.jpg",
      alt: "Golden fried chicken wings piled high in a foil tray",
    },
  },
  {
    id: "peppered-turkey-arm",
    name: "Fried Turkey Arm Dipped in Pepper Sauce",
    description:
      "Fried turkey arms dipped in a rich, spicy pepper sauce, packed generously in a 2-litre container. Made for sharing.",
    price: 25000,
    priceUnit: "per 2 litres",
    image: {
      src: "/images/dishes/peppered-turkey-arm.jpg",
      alt: "Fried turkey arms coated in spicy red pepper sauce",
    },
  },
];

/* ---------- Signature sides (individually priced) ---------- */

export type Side = {
  id: string;
  name: string;
  description: string;
  price?: number;
  /** Shown after the price, e.g. "per 250ml". */
  priceUnit?: string;
  image: { src: string; alt: string };
};

/** Add new priced sides here; each gets a compact card and WhatsApp order button on the Menu page. */
export const sides: Side[] = [
  {
    id: "coleslaw",
    name: "Coleslaw",
    description: "A healthy combination of crunchy vegetables, mixed with our signature cream to taste.",
    price: 5000,
    image: { src: "/images/dishes/coleslaw.jpg", alt: "Creamy coleslaw with shredded cabbage and carrots in a glass bowl" },
  },
  {
    id: "suya-spice-chicken-salad",
    name: "Suya Spice Chicken Salad",
    description: "A variety of vegetables, mixed with suya-spiced chicken and our mixed cream to taste.",
    price: 10000,
    image: {
      src: "/images/dishes/suya-chicken-salad.jpg",
      alt: "Creamy chicken salad with lettuce, sweetcorn, peas and carrots on a teal plate",
    },
  },
  {
    id: "premium-potato-salad",
    name: "Premium Potato Salad",
    description:
      "A delightful medley of tender, boiled French potatoes, crisp carrots, sweet green peas, savoury chicken franks and perfectly boiled eggs, generously coated in a rich, creamy mayonnaise dressing.",
    price: 10000,
    priceUnit: "per 250ml",
    image: {
      src: "/images/dishes/premium-potato-salad.jpg",
      alt: "Creamy potato salad with diced potatoes, carrots, green peas, chicken franks and egg in a wooden bowl",
    },
  },
];
