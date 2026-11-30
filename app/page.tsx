import Link from "next/link";
import { ArrowRight, Check, Quote } from "lucide-react";
import { Button, ImageSlot, SectionHeading } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { Logo } from "@/components/Wordmark";
import { SpinningPlate } from "@/components/SpinningPlate";
import Image from "next/image";
import { OrderCTA } from "@/components/OrderCTA";
import {
  brandBadge,
  brandLine,
  chef,
  promise,
  experience,
  featuredMenu,
  hero,
  homeServices,
  lunchPlan,
  naira,
  subscriptionPlans,
  packaging,
  testimonials,
} from "@/lib/content";
import { site, whatsappLink } from "@/lib/site";

const realTestimonials = testimonials.filter((t) => !t.placeholder);

export default function Home() {
  return (
    <>
      {/* 1. Hero */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-burgundy-950 lg:items-center">
        {/* Phone & tablet: Chef Uriel fills the hero, softly blurred */}
        <Image
          src={chef.photo}
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 1px, 100vw"
          className="scale-110 object-cover object-[50%_20%] blur-[2px] lg:hidden"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-burgundy-950/30 via-burgundy-950/55 to-burgundy-950 lg:hidden"
          aria-hidden
        />
        {/* Laptop: brand background */}
        <ImageSlot image={hero.image} className="absolute inset-0 hidden lg:block" sizes="100vw" />
        <div
          className="absolute inset-0 hidden bg-gradient-to-b from-burgundy-950/85 via-burgundy-900/75 to-burgundy-950/95 lg:block"
          aria-hidden
        />

        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-6 pb-14 pt-28 lg:grid-cols-[1fr_1.1fr] lg:px-4 lg:pb-16 lg:pt-32">
          {/* Text: kept short */}
          <div className="text-center lg:text-left">
            <h1>
              <span className="sr-only">
                {site.name}: {site.tagline}
              </span>
              <Logo
                size={220}
                priority
                className="hidden h-48 w-48 shadow-2xl shadow-black/50 ring-1 ring-gold-500/50 lg:block"
              />
            </h1>
            <p className="font-display text-4xl leading-tight text-cream-50 drop-shadow-lg sm:text-5xl lg:mt-8 lg:text-4xl lg:italic lg:text-cream-100">
              {brandLine}
            </p>
            <span className="gold-rule mx-auto mt-5 lg:mx-0" aria-hidden />
            <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-cream-200/90 sm:text-lg lg:mx-0">
              {hero.intro}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-4 lg:justify-start">
              <Button href={whatsappLink()}>Order Now</Button>
              <Button href="/menu" variant="cream">
                View Menu
              </Button>
            </div>
          </div>

          {/* Laptop: spinning plate with Chef Uriel beside it */}
          <div className="relative hidden w-full lg:block">
            <div className="ml-auto w-[78%]">
              <SpinningPlate src={hero.plate.src} alt={hero.plate.alt} />
            </div>
            <figure className="absolute bottom-[-6%] left-0 w-[46%]">
              <div className="overflow-hidden rounded-t-full border-2 border-gold-500 bg-burgundy-950 shadow-2xl shadow-black/60">
                <Image
                  src={chef.photo}
                  alt={chef.alt}
                  width={640}
                  height={640}
                  priority
                  sizes="(min-width: 1024px) 260px, 45vw"
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-2 text-center font-display text-base italic text-gold-300 sm:text-lg">
                {site.chef.shortName}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 2. The Uriel Experience */}
      <section className="px-4 py-16 sm:py-24">
        <SectionHeading eyebrow="What makes us different" title="The Uriel Experience" />
        <div className="mx-auto mt-10 grid max-w-6xl gap-3 sm:mt-14 sm:gap-6 md:grid-cols-3">
          {experience.map((e) => (
            <article
              key={e.title}
              className="group flex items-center gap-4 border border-cream-200 bg-white px-5 py-5 text-left shadow-sm transition-shadow hover:shadow-xl hover:shadow-burgundy-900/5 md:block md:px-8 md:py-10 md:text-center"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold-500/40 bg-cream-100 text-burgundy-800 transition-colors group-hover:bg-burgundy-800 group-hover:text-gold-400 md:mx-auto md:h-16 md:w-16">
                <Icon name={e.icon} className="h-6 w-6 md:h-7 md:w-7" />
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold text-burgundy-900 md:mt-6 md:text-2xl">{e.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink/75 md:mt-3 md:text-base">{e.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Our Promise (brand foundation) */}
      <section className="px-4 pb-16 sm:pb-24">
        <div className="relative mx-auto grid max-w-6xl items-center gap-8 overflow-hidden bg-forest-900 px-6 py-10 text-cream-100 sm:gap-10 sm:px-12 sm:py-12 md:grid-cols-[1fr_1.3fr]">
          <div className="bg-motif absolute inset-0 opacity-60" aria-hidden />
          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold-400">Our promise</p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-5xl">{promise.intro}</h2>
            <div className="mt-8 hidden h-32 w-32 flex-col items-center justify-center rounded-full border-2 border-gold-500 bg-cream-100 text-center text-burgundy-900 shadow-xl sm:inline-flex">
              <Icon name="heart" className="h-5 w-5 text-burgundy-700" />
              {brandBadge.map((l) => (
                <span key={l} className="mt-1 text-[0.6rem] font-semibold uppercase leading-tight tracking-[0.15em]">
                  {l}
                </span>
              ))}
            </div>
          </div>
          <ul className="relative grid grid-cols-2 gap-x-4 gap-y-3 sm:gap-x-8 sm:gap-y-4">
            {promise.points.map((p) => (
              <li key={p} className="flex items-center gap-2 border-b border-gold-500/20 pb-2 font-display text-lg leading-tight sm:gap-3 sm:pb-3 sm:text-2xl">
                <Check className="h-5 w-5 shrink-0 text-gold-400" aria-hidden /> {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Featured Menu */}
      <section className="bg-motif bg-burgundy-900 px-4 py-16 sm:py-24">
        <SectionHeading eyebrow="Featured menu" title="A Variety of Delicious Delicacies" tone="dark">
          Beautifully prepared meals inspired by Nigerian traditions, African flavours, and continental favourites.
        </SectionHeading>
        <div className="mx-auto mt-10 max-w-6xl space-y-10 sm:mt-16 sm:space-y-16">
          {featuredMenu.map((cat) => (
            <div key={cat.slug}>
              <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-gold-500/25 pb-4 sm:mb-6">
                <div>
                  <h3 className="font-display text-3xl font-semibold text-gold-400">{cat.title}</h3>
                  <p className="mt-1 text-sm text-cream-200/80">{cat.blurb}</p>
                </div>
                <Link
                  href="/menu"
                  className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.2em] text-cream-100 hover:text-gold-300"
                >
                  See more <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
              <ul
                className={`-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:gap-4 md:overflow-visible md:px-0 md:pb-0 ${
                  cat.items.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"
                }`}
              >
                {cat.items.map((item) => (
                  <li key={item.name} className="group relative w-36 shrink-0 snap-start md:w-auto">
                    <ImageSlot
                      image={item.image}
                      className="aspect-[4/5] transition-transform duration-500 group-hover:scale-[1.02]"
                      sizes="(min-width: 768px) 25vw, 50vw"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-burgundy-950/95 to-transparent px-3 pb-3 pt-12 md:px-4 md:pb-4">
                      <p className="font-display text-lg leading-tight text-cream-50 md:text-xl">{item.name}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 sm:mt-14 text-center">
          <Button href="/menu" variant="outline">
            Explore Our Menu
          </Button>
        </div>
      </section>

      {/* Weekday lunch subscription highlight */}
      <section className="px-4 py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 border border-gold-500/30 bg-cream-100 p-8 sm:p-12 md:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-forest-700">
              Now serving {lunchPlan.location}
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-burgundy-900 sm:text-5xl">{lunchPlan.title}</h2>
            <span className="gold-rule mt-5" aria-hidden />
            <p className="mt-5 text-lg leading-relaxed text-ink/80">{lunchPlan.text}</p>
            <p className="mt-4 font-display text-2xl text-burgundy-800">
              Lite · Standard · Elite plans, from{" "}
              <span className="font-semibold">{naira(Math.min(...subscriptionPlans.map((p) => p.price)))}</span> a week
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href={whatsappLink("Hello Uriel Cuisine! I'd like to subscribe to the weekday lunch plan in Agbara.")}>
                Subscribe on WhatsApp
              </Button>
              <Button href="/meal-plans" variant="burgundy">
                See Plans &amp; Prices
              </Button>
            </div>
          </div>
          <ul className="space-y-4 bg-forest-900 p-8 text-cream-100">
            <li className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">{lunchPlan.schedule}</li>
            {lunchPlan.includes.map((inc) => (
              <li key={inc} className="flex items-center gap-3 font-display text-2xl">
                <Check className="h-5 w-5 shrink-0 text-gold-400" aria-hidden /> {inc}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Chef's Story */}
      <section className="bg-cream-100 px-4 py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div className="relative mx-auto w-full max-w-[16rem] md:max-w-none">
            <div className="absolute -left-3 -top-3 h-full w-full border border-gold-500/50 md:-left-4 md:-top-4" aria-hidden />
            <ImageSlot
              image={{ src: chef.photo, alt: chef.alt }}
              label="Portrait of Chef Uriel"
              className="relative aspect-[4/5]"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-forest-700">The heart behind Uriel Cuisine</p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-burgundy-900 sm:text-5xl">
              Meet {site.chef.fullName}
            </h2>
            <span className="gold-rule mt-5" aria-hidden />
            <blockquote className="mt-6 border-l-2 border-gold-500 pl-5 font-display text-xl italic leading-snug text-ink/85 sm:pl-6 sm:text-2xl">
              &ldquo;From childhood moments of caring for others through food to creating a brand inspired by the Holy
              Spirit, Chef Uriel believes every meal should carry love, excellence, and a story.&rdquo;
            </blockquote>
            <Link
              href="/our-story#certifications"
              className="mt-6 flex items-center gap-3 text-sm text-forest-800 hover:text-burgundy-800"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest-900 text-gold-400">
                <Icon name="star" className="h-4 w-4" />
              </span>
              <span>
                <span className="font-semibold">Professionally trained &amp; certified</span> in food safety, catering, baking, pastries,
                desserts and drinks, including Hilda Baci&apos;s Record-Breaking Online Cooking Class
              </span>
            </Link>
            <div className="mt-8">
              <Button href="/our-story" variant="burgundy">
                Read My Story
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Premium Packaging */}
      <section className="bg-burgundy-950 px-4 py-16 sm:py-24">
        <SectionHeading eyebrow="Premium packaging" title="Every detail matters." tone="dark">
          From the first look to the last bite.
        </SectionHeading>
        <ul className="-mx-4 mt-10 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 sm:mt-14 md:mx-auto md:grid md:max-w-6xl md:grid-cols-4 md:gap-4 md:overflow-visible md:px-0 md:pb-0">
          {packaging.map((p, i) => (
            <li key={p.label} className={`w-40 shrink-0 snap-start md:w-auto ${i % 2 === 1 ? "md:mt-10" : ""}`}>
              <ImageSlot
                image={p.image}
                label={p.label}
                className="aspect-[3/4] border border-gold-500/20"
                sizes="(min-width: 768px) 25vw, 50vw"
              />
              <p className="mt-3 text-center text-xs uppercase tracking-[0.25em] text-cream-200/75">{p.label}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 6. Services */}
      <section className="px-4 py-16 sm:py-24">
        <SectionHeading eyebrow="Our services" title="Made for Every Table" />
        <div className="mx-auto mt-10 grid max-w-6xl grid-cols-2 gap-3 sm:mt-14 sm:gap-6 lg:grid-cols-4">
          {homeServices.map((s) => (
            <Link
              key={s.title}
              href="/services"
              className="group flex flex-col items-center border-t-2 border-forest-700 bg-white px-3 py-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-burgundy-900/5 sm:px-6 sm:py-10"
            >
              <Icon name={s.icon} className="h-8 w-8 text-burgundy-700 transition-colors group-hover:text-gold-600 sm:h-10 sm:w-10" />
              <h3 className="mt-3 font-display text-xl font-semibold leading-tight text-burgundy-900 sm:mt-5 sm:text-2xl">{s.title}</h3>
              <p className="mt-2 text-sm text-ink/70">{s.text}</p>
            </Link>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-ink/70">
          Event catering &amp; hospitality · African fusion meals &amp; private dining · Available for booking and travel.
        </p>
      </section>

      {/* 7. Testimonials: shown only once real reviews are added in lib/content.ts */}
      {realTestimonials.length > 0 && (
      <section className="bg-cream-100 px-4 py-16 sm:py-24">
        <SectionHeading eyebrow="Kind words" title="What Our Customers Say" />
        <div className="mx-auto mt-10 sm:mt-14 grid max-w-6xl gap-6 md:grid-cols-3">
          {realTestimonials.map((t, i) => (
            <figure key={i} className="relative flex flex-col bg-white p-8 shadow-sm">
              <Quote className="h-8 w-8 text-gold-500" aria-hidden />
              <blockquote className="mt-4 flex-1 font-display text-xl italic leading-snug text-ink/85">{t.quote}</blockquote>
              <figcaption className="mt-6 border-t border-cream-200 pt-4">
                <p className="font-semibold text-burgundy-900">{t.name}</p>
                <p className="text-xs uppercase tracking-[0.2em] text-forest-700">{t.detail}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      )}

      <OrderCTA />
    </>
  );
}
