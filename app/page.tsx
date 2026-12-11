import Image from "next/image";
import Link from "next/link";
import QuoteForm from "./components/QuoteForm";
import {
  businessName,
  displayPhone,
  jsonLd,
  seoLocations,
  thumbtackUrl,
} from "@/lib/seo";

const services = [
  {
    title: "Residential Moving in Alabama",
    slug: "residential-moving",
    copy: "Home and apartment movers with clear timelines, careful furniture protection, and respectful crews.",
  },
  {
    title: "Commercial Moving Services",
    slug: "commercial-moving",
    copy: "Office and small-business moves with after-hours and weekend availability to keep your business running.",
  },
  {
    title: "Long Distance Moving from Alabama to Georgia",
    slug: "long-distance-moving",
    copy: "Coordinated one-way and long-distance moving across Alabama, Georgia, and nearby Southeast routes.",
  },
  {
    title: "Piano Moving Services",
    slug: "piano-moving",
    copy: "Safe, smooth, and secure piano relocation within the same building or to a new location.",
  },
  {
    title: "Movers Only Loading and Unloading",
    slug: "movers-only-loading-unloading",
    copy: "Already have your own truck? BBA Movers can supply movers only to assist with loading and unloading.",
  },
];

const processSteps = [
  {
    title: "Tell us about the move",
    copy: "Share your dates, size, and any special items for a fast, accurate quote.",
  },
  {
    title: "We build your plan",
    copy: "We handle logistics, timing, and crew size so nothing gets missed.",
  },
  {
    title: "Move day, done right",
    copy: "A focused team that protects your space and delivers on schedule.",
  },
];

const pricing = [
  {
    title: "10 ft Truck",
    price: "$300",
    note: "Recommended for studio",
  },
  {
    title: "15 ft Truck",
    price: "$450",
    note: "Recommended for 1BR",
  },
  {
    title: "20 ft Truck",
    price: "$620",
    note: "Recommended for 2BR",
  },
  {
    title: "26 ft Truck",
    price: "$850",
    note: "Recommended for 3+BR",
  },
];

const pricingNotes = [
  "THE TRUCK SIZE YOU PICK IS UP TO YOU!",
  "Pricing applies to one-way trips.",
  "Mileage fees of $0-$3 per mile might be charged for the distance from the pick up to the drop off location in some cases.",
  "Up to $100/floor stairs fee to go downstairs.",
  "Up to $150/floor stairs fee to go upstairs.",
  "Free disassembly.",
  "$50 per item assembly for beds, washing machines & dryers.",
  "Free assembly for all other furniture items.",
  '*Some orders may be subject to additional "truck fees".',
  "*Rates updated as of 10 May 2026 and may be subject to changes in the future.",
];

const moversOnlyPricing = [
  {
    title: "10 ft Truck",
    price: "$150 load / $100 unload",
  },
  {
    title: "15 ft Truck",
    price: "$200 load / $150 unload",
  },
  {
    title: "20 ft Truck",
    price: "$260 load / $220 unload",
  },
  {
    title: "26 ft Truck",
    price: "$380 load / $350 unload",
  },
];

const reviews = [
  {
    name: "Dynasty G.",
    detail: "Verified",
    date: "Dec 21, 2025",
    quote:
      "BBA Movers truly came through for me at the last minute when my original moving company canceled. They arrived on time, communicated clearly from start to finish, and were extremely professional. The team unloaded my truck efficiently and handled everything with care. They were an absolute pleasure to work with during what could have been a very stressful situation. I will always choose BBA Movers for my moving needs and highly recommend them to anyone looking for reliable service!",
  },
  {
    name: "Dolores W.",
    detail: "Verified",
    date: "Dec 10, 2025",
    quote:
      "They were very friendly and took special care to insure there was no damage to my bachelors chest because they had to get it through a tight corner. I highly recommend them.",
  },
  {
    name: "Bo V.",
    detail: "Verified",
    date: "Dec 9, 2025",
    quote:
      "Loved working with this crew. They took the time to unload my boxes with care. They didn’t rush but were efficient at the same time. Also, they were all friendly and professional. I will use them again for any more of my moving needs.",
  },
  {
    name: "Bryan P.",
    detail: "Verified",
    date: "Jan 14, 2026",
    quote:
      "Excellent work. Moved a 50 year old piano from my mother’s house to mine. Very happy and will do business with them again. I highly recommend them for your move.",
  },
  {
    name: "Bre N.",
    detail: "Verified",
    date: "Feb 1, 2026",
    quote:
      "This was my first time hiring movers and they were great! Very communicative, assisted with disassembling and assembling furniture. I would highly recommend them to a friend and use them in the future if needed.",
  },
  {
    name: "Kristin K.",
    detail: "Verified",
    date: "Feb 16, 2026",
    quote:
      "I needed help making a move without a lot of notice. These guys were able to accommodate a tight schedule and offer a very reasonable price, with no hidden or surprise fees. They were quick to respond and patient with all of my questions. They were very communicative the day of the move to let me know when they were on the way and that they would be arriving at the time expected. They were very professional and friendly and handled everything so smoothly. BBA Movers is top notch and will be my first call if I need these services again in the future.",
  },
  {
    name: "Jon B.",
    detail: "Verified",
    date: "Feb 21, 2026",
    quote:
      "Great communication and attention to detail. BBA took care of the entire move and no issues whatsoever. They disassembled my toddlers bunk bed with precision and quickness. Very friendly and customer service oriented. Highly recommend and hope to use their service again in the future.",
  },
  {
    name: "KJ J.",
    detail: "Verified",
    date: "Mar 4, 2026",
    quote:
      "Friendly, fast service! We were looking for one-way moving help, Kevin responded very quickly and happily accepted the job. They showed up on time, they had their own tools and delivered!! There was attention to detail, strategic placements and meticulous execution. Hands down the best experience I’ve ever had with any moving company. I wish I could give more stars!!!",
  },
  {
    name: "Taariq K.",
    detail: "Verified",
    date: "Mar 6, 2026",
    quote:
      "Kevin and Ariana were great. Showed up on time and did an amazing job sorting two storage units into one larger unit. It was a pleasure working with them and we will definitely be hiring them in the future!",
  },
];

const galleryImages = [
  "/gallery-5.jpg",
  "/Moving%20photo.png",
  "/gallery-8.jpg",
  "/gallery-2.jpg",
  "/gallery-1.jpg",
];

const faqs = [
  {
    question: "How fast can I get a quote?",
    answer:
      "All quotes are delivered the same day. If we need more detail, we’ll call within a few hours.",
  },
  {
    question: "Do you serve areas outside Alabama?",
    answer:
      "Yes. We handle long-distance moves across the Southeast, including Georgia and neighboring states.",
  },
  {
    question: "What if my date changes?",
    answer:
      "We’ll adjust your schedule based on availability. The earlier we know, the more options we can offer.",
  },
  {
    question: "What happens if my items don’t fit in the one way truck?",
    answer:
      "If the truck is full and you still have some leftover items, you will have to pay for another truck load to pick up the rest of your items. But we will discount subsequent trips!",
  },
  {
    question: "What is mileage charge?",
    answer:
      "Mileage fees of $0-$3 per mile might be charged for the distance from the pick up to the drop off location in some cases.",
  },
  {
    question:
      "Do I have to pay more if the job is taking longer than expected?",
    answer:
      "No. Your one-way fee is valid until your job is complete, no matter how long or short the job takes. We will work efficiently until you get what you paid for.",
  },
  {
    question: "Will all my items be transported?",
    answer:
      "BBA Movers is responsible for transporting furniture, appliances, moving boxes, and bags. We have a fee for pianos. We also transport other musical equipment and work tools, but we may or may not charge a fee. We do not take loose items, propane tanks, lamps, or shoe boxes. We do not offer packing services.",
  },
  {
    question:
      "Do I need to disassemble all my furniture before the movers get here?",
    answer:
      "You can do that if you want to, but you do not have to. BBA Movers will disassemble anything we need to disassemble at no extra cost.",
  },
  {
    question: "Will the movers assemble all my furniture?",
    answer:
      "BBA Movers will charge an assembly fee of $50 per item for beds, washing machines, and dryers. Any other assembly will be taken care of for free (for example, dressers and tables).",
  },
  {
    question: "Will I need to pay extra for my furniture to be wrapped?",
    answer:
      "Furniture protection via wrapping and blankets is given to the customer at no extra cost. If you demand bubble wrapping, we may or may not charge a fee for that. Call us and give us details to know where you stand.",
  },
  {
    question: "What sort of extra fees can I expect to pay?",
    answer:
      "Possible add-ons include piano fees, stairs fees, mileage fees, assembly fees, and bubble wrapping fees. There may or may not be an extra fee for bulky items (like exercise equipment), very heavy uncommon items, work tools, very large safes, and very heavy musical appliances (some DJ sets, guitar speaker cabinets, and similar items).",
  },
  {
    question:
      "How many movers should I expect to show up and will I need to pay extra for more movers?",
    answer:
      "The number of movers for your job will be decided by BBA Movers based on staff availability and the complexity of your job. You will never need to pay extra for more movers, and requesting fewer movers will not reduce your amount due.",
  },
];

export default function Home() {
  return (
    <div className="page-bg min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd.movingCompany),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd.faq(faqs)),
        }}
      />
      <div className="px-6 pb-16 pt-8 sm:px-10 lg:px-16">
        <header className="relative mx-auto flex w-full max-w-6xl items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[color:var(--brand-ember)]/10">
              <Image
                src="/logo.png"
                alt="BBA Movers logo"
                width={54}
                height={54}
                priority
              />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-[color:var(--muted)]">
                BBA Movers
              </p>
              <p className="text-xs text-[color:var(--muted)]">
                Alabama &amp; Georgia Movers
              </p>
            </div>
          </div>
          <div className="hidden items-center gap-4 text-sm text-[color:var(--muted)] md:flex">
            <span>Montgomery-based moving crew</span>
            <span className="h-1 w-1 rounded-full bg-[color:var(--brand-ember)]/40" />
            <span>Residential, Commercial &amp; Long Distance</span>
          </div>
          <div className="hidden items-center gap-3 md:flex">
            <a
              className="outline-button rounded-xl px-4 py-2 text-sm font-semibold"
              href="tel:13349122747"
            >
              Call 334 912 2747
            </a>
            <a
              className="cta-button rounded-xl px-5 py-2 text-sm font-semibold"
              href="#quote"
            >
              Request a Quote
            </a>
          </div>
        </header>

        <main className="mx-auto mt-10 w-full max-w-6xl space-y-24">
          <section className="relative overflow-hidden rounded-[32px] border border-[color:var(--brand-ember)]/10 bg-transparent p-8 shadow-[0_20px_50px_rgba(142,47,31,0.12)] lg:p-10">
            <div className="absolute inset-0 z-0">
              <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,247,223,0.75),rgba(255,214,115,0.6),rgba(255,255,255,0.8))]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,210,77,0.2),transparent_60%)]" />
            </div>
            <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="text-[17px] sm:text-[18px]">
                <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">
                  Professional Moving & Relocation Services
                </p>
                <h1 className="section-title mt-4 text-4xl font-semibold leading-tight text-[color:var(--ink)] sm:text-6xl">
                  Movers in Montgomery, AL Serving Alabama and Georgia
                </h1>
                <p className="mt-4 max-w-xl text-[18px] text-[color:var(--muted)] sm:text-[19px]">
                  <span className="text-[color:var(--ink)]">
                    Residential, commercial, piano, movers-only, and
                    long-distance moving help with clear pricing and careful
                    crews.
                  </span>
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    className="cta-button rounded-full px-6 py-3 text-sm font-semibold"
                    href="#quote"
                  >
                    Request a Quote
                  </a>
                  <a
                    className="outline-button rounded-full px-6 py-3 text-sm font-semibold"
                    href="#contact"
                  >
                    Contact Us
                  </a>
                </div>
                <p className="mt-6 text-base font-semibold text-[color:var(--accent)]">
                  Same-day availability · No hidden fees · Call {displayPhone}
                </p>
              </div>

              <div className="glass-card hidden rounded-[28px] p-6 lg:block">
                <div className="rounded-2xl bg-[color:var(--brand-ember)]/10 p-6 text-[16.5px] sm:text-[17px]">
                  <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">
                    A move plan built around your needs
                  </p>
                  <h2 className="section-title mt-4 text-3xl font-semibold text-[color:var(--ink)] sm:text-4xl">
                    Clear details before move day.
                  </h2>
                  <p className="mt-3 text-base text-[color:var(--muted)]">
                    BBA Movers reviews the route, truck size, stairs, access,
                    and specialty items before confirming your moving plan.
                  </p>
                  <div className="mt-6 rounded-2xl border border-white/50 bg-white/80 p-4 text-base text-[color:var(--muted)]">
                    Based in Montgomery and serving Alabama and Georgia routes.
                    Full truck packages and movers-only help are available.
                  </div>
                </div>
              </div>
            </div>
            <div className="relative z-10 mt-10 lg:mt-12">
              <Image
                src="/Moving%20photo.png"
                alt="BBA Movers team loading furniture for a residential move in Alabama"
                width={1400}
                height={720}
                className="h-64 w-full rounded-[28px] object-cover shadow-[0_18px_40px_rgba(142,47,31,0.18)] sm:h-72 lg:h-80"
                priority
              />
            </div>
          </section>

          <section className="grid gap-6 md:grid-cols-6">
            {services.map((service, index) => {
              const layoutClass =
                index === 3
                  ? "md:col-span-2 md:col-start-2"
                  : index === 4
                    ? "md:col-span-2 md:col-start-4"
                    : "md:col-span-2";

              return (
                <div
                  key={service.title}
                  className={`glass-card rounded-3xl p-6 ${layoutClass}`}
                >
                  <h3 className="section-title text-2xl font-semibold text-[color:var(--ink)]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm text-[color:var(--muted)]">
                    {service.copy}
                  </p>
                  <Link
                    href={`/services/${service.slug}`}
                    className="mt-4 inline-flex text-sm font-semibold text-[color:var(--accent)] underline decoration-[color:var(--brand-ember)]/30 underline-offset-4"
                  >
                    Learn more
                  </Link>
                  <div className="mt-4 aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[color:var(--brand-ember)]/10">
                    <Image
                      src={
                        service.title === "Residential Moving in Alabama"
                          ? "/Residential%20Moving.png"
                          : service.title === "Commercial Moving Services"
                            ? "/gallery-2.jpg"
                            : service.title ===
                                "Long Distance Moving from Alabama to Georgia"
                              ? "/gallery-12.jpg"
                              : service.title ===
                                  "Movers Only Loading and Unloading"
                                ? "/gallery-13.jpg"
                                : "/BBA_Movers_Piano_Move.png"
                      }
                      alt={`${businessName} ${service.title.toLowerCase()} service`}
                      width={600}
                      height={360}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
              );
            })}
          </section>

          <section
            id="service-areas"
            className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">
                Service areas
              </p>
              <h2 className="section-title mt-4 text-3xl font-semibold">
                Alabama movers serving Georgia routes too.
              </h2>
              <p className="mt-4 text-sm text-[color:var(--muted)]">
                BBA Movers helps with local moves, one-way truck moves, and
                long-distance relocations throughout Alabama and Georgia,
                including apartment, home, office, piano, loading, and
                unloading jobs.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {seoLocations.map((location) => (
                <Link
                  key={location.slug}
                  href={`/locations/${location.slug}`}
                  className="rounded-2xl border border-[color:var(--brand-ember)]/10 bg-white/80 px-5 py-4 text-base font-semibold text-[color:var(--ink)]"
                >
                  {location.city}, {location.state}
                </Link>
              ))}
              <Link
                href="/locations"
                className="rounded-2xl border border-[color:var(--brand-ember)]/20 bg-[color:var(--brand-yellow)]/20 px-5 py-4 text-base font-semibold text-[color:var(--ink)]"
              >
                View all service areas
              </Link>
            </div>
          </section>

          <section className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">
                How it works
              </p>
              <h2 className="section-title mt-4 text-3xl font-semibold">
                Clear steps, good energy.
              </h2>
              <p className="mt-4 text-sm text-[color:var(--muted)]">
                You’ll always know who’s handling your move, what’s next, and
                how to reach us if anything changes.
              </p>
            </div>
            <div className="grid gap-4">
              {processSteps.map((step, index) => (
                <div
                  key={step.title}
                  className="flex gap-4 rounded-3xl border border-[color:var(--brand-ember)]/10 bg-white/80 p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[color:var(--brand-tangerine)]/20 text-sm font-semibold text-[color:var(--accent)]">
                    0{index + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{step.title}</h3>
                    <p className="mt-2 text-sm text-[color:var(--muted)]">
                      {step.copy}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="pricing">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">
                  Pricing
                </p>
                <h2 className="section-title mt-3 text-3xl font-semibold">
                  Simple packages for one-way trips.
                </h2>
                <p className="mt-3 max-w-xl text-sm text-[color:var(--muted)]">
                  Choose the truck size that fits your move. We’ll confirm the
                  final moving rate once we map your Alabama or Georgia route,
                  timing, stairs, and any specialty items.
                </p>
              </div>
              <a
                className="cta-button rounded-full px-4 py-2 text-sm font-semibold"
                href="#quote"
              >
                Request a Quote
              </a>
            </div>
            <div className="mt-8 grid gap-6 lg:grid-cols-4">
              {pricing.map((item) => (
                <div
                  key={item.title}
                  className={`glass-card flex h-full flex-col rounded-3xl p-6 ${
                    item.title === "20 ft Truck" ? "featured-pricing" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm uppercase tracking-[0.2em] text-[color:var(--muted)]">
                      {item.title}
                    </p>
                    {item.title === "20 ft Truck" ? (
                      <span className="rounded-full bg-[color:var(--brand-yellow)]/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[color:var(--accent)]">
                        Best Value
                      </span>
                    ) : null}
                  </div>
                  <p className="section-title mt-3 text-2xl font-semibold text-[color:var(--ink)]">
                    {item.price}
                  </p>
                  <p className="mt-2 text-sm text-[color:var(--muted)]">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-6 grid gap-2 text-sm text-[color:var(--muted)] sm:grid-cols-2">
              {pricingNotes.map((note) => (
                <div key={note} className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-[color:var(--brand-tangerine)]" />
                  <span>{note}</span>
                </div>
              ))}
            </div>
          </section>

          <section id="movers-only-pricing">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">
                  Movers Only Prices
                </p>
                <h2 className="section-title mt-3 text-3xl font-semibold">
                  Loading and unloading only.
                </h2>
                <p className="mt-3 max-w-xl text-sm text-[color:var(--muted)]">
                  Already have your own truck? Pick your truck size and choose
                  the help you need.
                </p>
              </div>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {moversOnlyPricing.map((item) => (
                <div
                  key={item.title}
                  className="glass-card flex h-full flex-col rounded-3xl p-6"
                >
                  <p className="text-sm uppercase tracking-[0.2em] text-[color:var(--muted)]">
                    {item.title}
                  </p>
                  <p className="section-title mt-3 text-2xl font-semibold text-[color:var(--ink)]">
                    {item.price}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section id="photos">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">
                  Move highlights
                </p>
              </div>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {galleryImages.map((src, index) => (
                <div
                  key={`photo-${index}`}
                  className="relative h-56 overflow-hidden rounded-2xl bg-[color:var(--brand-ember)]/10"
                >
                  <Image
                    src={src}
                    alt={`${businessName} moving crew and truck photo ${index + 1}`}
                    width={900}
                    height={700}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </section>

          <section id="reviews">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">
                  Reviews
                </p>
                <h2 className="section-title mt-3 text-3xl font-semibold">
                  Real People, Real Reviews
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  className="outline-button rounded-full px-4 py-2 text-sm font-semibold"
                  href={thumbtackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  See reviews on Thumbtack
                </a>
                <a
                  className="cta-button rounded-full px-4 py-2 text-sm font-semibold"
                  href="#quote"
                >
                  Get my quote
                </a>
              </div>
            </div>
            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              {reviews.map((review) => (
                <div
                  key={review.name}
                  className="glass-card flex h-full flex-col rounded-3xl p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[color:var(--muted)]">
                    <span className="font-semibold text-[color:var(--ink)]">
                      {review.name}
                    </span>
                    <span>{review.date}</span>
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-sm text-[color:var(--muted)]">
                    <span className="text-[color:#2f9f5b]">★★★★★</span>
                    <span>{review.detail} customer review</span>
                  </div>
                  <p className="text-sm text-[color:var(--muted)]">
                    “{review.quote}”
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section id="quote">
            <div className="glass-card grid gap-10 rounded-[32px] p-8 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">
                  Request a quote
                </p>
                <h2 className="section-title mt-4 text-3xl font-semibold">
                  Let’s map out your move.
                </h2>
                <p className="mt-4 text-sm text-[color:var(--muted)]">
                  Share a few details and we’ll confirm timing, pricing, and the
                  best crew size. No surprises, no awkward upsells.
                </p>
                <div className="mt-6 grid gap-3 text-sm text-[color:var(--muted)]">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[color:var(--brand-tangerine)]" />
                    Residential, commercial &amp; long distance
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[color:var(--brand-tangerine)]" />
                    Based in Montgomery, serving Alabama and Georgia
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[color:var(--brand-tangerine)]" />
                    Response in 1 business day
                  </div>
                </div>
              </div>

              <QuoteForm />
            </div>
          </section>

          <section className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">
                FAQ
              </p>
              <h2 className="section-title mt-3 text-3xl font-semibold">
                Questions we hear all the time.
              </h2>
            </div>
            <div className="grid gap-4">
              {faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-3xl border border-[color:var(--brand-ember)]/10 bg-white/80 p-6"
                >
                  <p className="text-base font-semibold text-[color:var(--ink)]">
                    {faq.question}
                  </p>
                  <p className="mt-2 text-sm text-[color:var(--muted)]">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>

      <footer
        id="contact"
        className="border-t border-[color:var(--brand-ember)]/10 bg-white/80"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-[color:var(--muted)]">
              BBA Movers
            </p>
            <p className="text-xs text-[color:var(--muted)]">
              Montgomery-based residential, commercial, and long-distance
              movers
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-[color:var(--muted)]">
            <Link
              href="/services"
              className="underline decoration-[color:var(--brand-ember)]/40 underline-offset-4"
            >
              Services
            </Link>
            <Link
              href="/locations"
              className="underline decoration-[color:var(--brand-ember)]/40 underline-offset-4"
            >
              Service Areas
            </Link>
            <a href="tel:13349122747">Call 334 912 2747</a>
            <span>Montgomery, AL</span>
          </div>
          <a
            className="cta-button rounded-full px-5 py-2 text-sm font-semibold"
            href="#quote"
          >
            Request a Quote
          </a>
        </div>
        <div className="border-t border-[color:var(--brand-ember)]/10">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-center gap-2 px-6 py-4 text-xs text-[color:var(--muted)] sm:px-10 lg:px-16">
            <span>Built by</span>
            <a
              className="underline decoration-[color:var(--brand-ember)]/40 underline-offset-4"
              href="https://prairies.studio"
              target="_blank"
              rel="noopener noreferrer"
            >
              prairies.studios
            </a>
          </div>
        </div>
      </footer>

      <div className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 md:hidden">
        <div className="glass-card flex items-center justify-between gap-3 rounded-full px-4 py-3">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--muted)]">
              Ready to move?
            </p>
            <p className="text-sm font-semibold text-[color:var(--ink)]">
              Get your quote today
            </p>
          </div>
          <a
            className="cta-button rounded-full px-4 py-2 text-sm font-semibold"
            href="#quote"
          >
            Quote
          </a>
        </div>
      </div>
    </div>
  );
}
