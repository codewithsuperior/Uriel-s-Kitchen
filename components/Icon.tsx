import {
  Cake,
  CupSoda,
  Drumstick,
  IceCreamCone,
  Bike,
  CalendarCheck,
  CookingPot,
  Crown,
  Flame,
  Salad,
  Soup,
  Utensils,
  Wheat,
  Building2,
  Eye,
  HandHeart,
  Heart,
  HeartPulse,
  Leaf,
  Lightbulb,
  PartyPopper,
  ShieldCheck,
  Sparkles,
  Star,
  Sunrise,
  Target,
  Users,
  UtensilsCrossed,
  type LucideProps,
} from "lucide-react";

const icons = {
  cake: Cake,
  iceCream: IceCreamCone,
  drink: CupSoda,
  grill: Drumstick,
  soup: Soup,
  stew: CookingPot,
  rice: Wheat,
  comfort: Flame,
  healthy: Salad,
  crown: Crown,
  bike: Bike,
  calendar: CalendarCheck,
  utensilsPlain: Utensils,
  sunrise: Sunrise,
  star: Star,
  heartPulse: HeartPulse,
  handHeart: HandHeart,
  shield: ShieldCheck,
  lightbulb: Lightbulb,
  users: Users,
  eye: Eye,
  target: Target,
  heart: Heart,
  leaf: Leaf,
  sparkles: Sparkles,
  utensils: UtensilsCrossed,
  party: PartyPopper,
  building: Building2,
};

export type IconName = keyof typeof icons;

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const C = icons[name];
  return <C strokeWidth={1.4} aria-hidden {...props} />;
}

/* Brand marks are not in lucide; simple inline versions. */
export function ThreadsIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" aria-hidden {...props}>
      <path d="M16.5 11.2c-.6-2.4-2.3-3.6-4.6-3.6-2.8 0-4.6 2-4.6 4.6 0 2.7 1.9 4.7 4.7 4.7 2.3 0 3.6-1.3 3.6-2.9 0-1.7-1.4-2.6-3.2-2.6-1.6 0-2.7.8-2.7 2 0 1.1.9 1.8 2.1 1.8 2.2 0 3.3-2 3.3-4.9" />
      <path d="M19.5 7.5C18 4.6 15.4 3 12 3 6.8 3 3.5 6.8 3.5 12S6.8 21 12 21c3.6 0 6.3-1.8 7.6-4.8" />
    </svg>
  );
}

export function TikTokIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M16.6 3c.3 2.2 1.6 3.6 3.9 3.8v2.6a6.8 6.8 0 0 1-3.8-1.2v6.1c0 3.1-2.3 5.7-5.6 5.7A5.5 5.5 0 0 1 5.5 14c0-3.3 2.8-5.9 6.3-5.5v2.8c-1.6-.4-3.4.7-3.4 2.7a2.7 2.7 0 0 0 2.8 2.8c1.6 0 2.8-1.2 2.8-3.2V3h2.6z" />
    </svg>
  );
}

const socialIcons = { threads: ThreadsIcon, instagram: InstagramIcon, facebook: FacebookIcon, tiktok: TikTokIcon };

export function SocialIcon({
  network,
  ...props
}: { network: keyof typeof socialIcons } & React.SVGProps<SVGSVGElement>) {
  const C = socialIcons[network];
  return <C {...props} />;
}

export function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
    </svg>
  );
}

export function WhatsAppIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" />
    </svg>
  );
}
