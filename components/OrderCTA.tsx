import { site, whatsappLink } from "@/lib/site";
import { Button } from "./ui";

export function OrderCTA({
  title = "Ready to experience a taste of haven?",
  text = "Place your order today. From our kitchen to your table, with love.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-motif bg-forest-900 px-4 py-14 sm:py-20 text-center">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-gold-400">{site.name}</p>
      <h2 className="mx-auto max-w-2xl font-display text-4xl font-semibold text-cream-50 sm:text-5xl">{title}</h2>
      <p className="mx-auto mt-4 max-w-xl text-cream-200/85">{text}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Button href={whatsappLink()}>Order on WhatsApp</Button>
        <Button href="/contact" variant="outline">
          Contact Us
        </Button>
      </div>
    </section>
  );
}
