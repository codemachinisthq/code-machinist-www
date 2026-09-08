import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, CalendarClock, QrCode, Scale, Store } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { generatePageMetadata } from "@/lib/seo";

export const metadata: Metadata = generatePageMetadata({
  title: "TourTicketz — Case Study",
  description:
    "A booking and ticketing platform for tour operators and attractions: branded storefront on your own domain, capacity-controlled schedules, Stripe checkout into your own account, QR redemption at the door, and a double-entry back office.",
  path: "/projects/tourticketz",
});

const LIVE_URL = "https://tourticketz.com";

const TECH = [
  "Next.js",
  "NestJS",
  "TypeScript",
  "Prisma",
  "PostgreSQL",
  "Redis",
  "Stripe",
  "React",
  "Tailwind CSS",
  "Docker",
];

const RESULTS = [
  { icon: Store, label: "Own domain", value: "Branded", desc: "Storefront per operator, not a marketplace listing" },
  { icon: CalendarClock, label: "One inventory", value: "Web + desk", desc: "Online and walk-up sell the same slots" },
  { icon: Scale, label: "Every movement", value: "Double-entry", desc: "Balances derived from the ledger, never typed" },
  { icon: QrCode, label: "At the door", value: "QR scan", desc: "Redemption gated by role permissions" },
];

const TL_DR = [
  {
    label: "Product",
    value:
      "A booking and ticketing platform for anything that happens at a time with a fixed capacity — tours, timed entry, classes, workshops, events and rental sessions.",
  },
  {
    label: "Problem",
    value:
      "Small operators either run on spreadsheets, phone calls and paper tickets, or list on a marketplace that owns the customer relationship and takes a cut of every booking.",
  },
  {
    label: "Solution",
    value:
      "Each operator gets their own branded storefront on their own domain, capacity-controlled schedules, checkout that settles into their own Stripe account, QR tickets redeemed at the door, a walk-up sales desk, and a full double-entry back office behind all of it.",
  },
  {
    label: "Hardest part",
    value:
      "Keeping one inventory honest across two sales channels at once, and making the money side auditable rather than editable — reversing entries instead of corrections, commissions frozen at the moment of sale.",
  },
  {
    label: "Stack",
    value: "Next.js · NestJS · TypeScript · Prisma · PostgreSQL · Redis · Stripe · Docker",
  },
];

const HIGHLIGHTS = [
  {
    n: "01",
    title: "One inventory, two channels",
    body:
      "The front desk is not a separate system. A walk-up sale is a multi-line booking against the same slots the storefront sells, so a busy morning at the counter shrinks online availability in real time. While a traveller is in checkout their seats are held, then either confirmed or released — capacity is enforced per slot, and the platform is built so a slot cannot be oversold from either side.",
  },
  {
    n: "02",
    title: "Schedules that expand into real occurrences",
    body:
      "Operators think in rules — every Tuesday and Thursday at 09:30, twice daily in summer. The booking engine expands those recurring rules into concrete, individually bookable occurrences months ahead, each carrying its own capacity, price and status. That is what makes a calendar sellable rather than merely displayable.",
  },
  {
    n: "03",
    title: "Money is posted, never typed",
    body:
      "Every sale, refund, void and transfer posts a balanced double-entry transaction. No balance anywhere in the product is a number someone entered — each is derived from the ledger. It costs more up front than a running total in a column, and it is the reason the year-end figures reconcile instead of being argued about.",
  },
  {
    n: "04",
    title: "Commissions frozen at the moment of sale",
    body:
      "Promoters and agencies earn on flat, percentage or per-ticket-type rules, and those rules change. The commission owed is snapshotted onto the sale as it happens, so editing a rule in March cannot silently rewrite what was owed in January. Retroactive maths is the fastest way to lose a partner's trust.",
  },
  {
    n: "05",
    title: "Reversing entries instead of edits",
    body:
      "The audit trail is append-only and money operations are idempotent, so a retried request cannot double-charge or double-post. A mistake is corrected by posting its reversal, not by editing history — which means the books always explain themselves, including the mistakes.",
  },
  {
    n: "06",
    title: "Tickets that survive contact with the door",
    body:
      "Each booking issues QR tickets, delivered by email as codes plus a scannable pass. At the entrance a scan station handles them, built for the handheld and wedge scanners venues already own rather than assuming a staff member has the right phone. Redemption is a permission like any other, so who may let people in is a decision the operator makes.",
  },
  {
    n: "07",
    title: "Receipts on the hardware the desk already has",
    body:
      "Counter sales print sequential, per-branch receipt numbers straight to 58 mm and 80 mm thermal printers over ESC/POS, with a matching PDF for anyone who wants the file instead. Receipt templates are configurable per tenant, because a receipt is often the only paperwork a walk-up customer ever gets.",
  },
  {
    n: "08",
    title: "The back office is a switch, not a migration",
    body:
      "Operators do not want accounting on day one; they want it the day the books start to matter to someone else. Turning it on is a toggle in settings — no second account, no data import, and no gap in the history, because every sale taken up to that point was already posted to the ledger as it happened.",
  },
];

const SHOTS = [
  {
    src: "/projects/tourticketz/hero.png",
    w: 2880,
    h: 1800,
    alt: "TourTicketz landing page: 'Put your bookings online, on your own domain' beside a mock storefront showing a tour with day and time slot pickers, remaining capacity per slot, and an issued ticket",
    caption: "The pitch, and the product in one frame: pick a day, pick a time, see what is left, get a ticket.",
  },
  {
    src: "/projects/tourticketz/what-you-sell.png",
    w: 2880,
    h: 1594,
    alt: "Section explaining what can be sold on the platform: tours, timed entry, classes and workshops, events, and rental sessions",
    caption: "The product is deliberately not tours-only. Anything with a time and a capacity fits the same model.",
  },
  {
    src: "/projects/tourticketz/features.png",
    w: 2880,
    h: 3468,
    alt: "Feature grid covering branded storefront, schedules and capacity, checkout and payments, tickets and redemption, desk sales, customers and staff, then the back office: double-entry ledger, cash and bank, agencies and procurement, promoters and commissions, reports and exports, audit and controls",
    caption: "Twelve modules across two halves — the shop at the front, the books behind it.",
  },
  {
    src: "/projects/tourticketz/pricing.png",
    w: 2880,
    h: 2500,
    alt: "Pricing section showing a €20 per month standard plan with the back office included, and a custom plan",
    caption: "One price, back office included, and no per-booking cut on top of Stripe's own fees.",
  },
];

export default function TourTicketzCaseStudy() {
  return (
    <main className="min-h-screen bg-bg-base text-text-primary">
      {/* Back nav */}
      <div className="mx-auto max-w-4xl px-4 sm:px-6 pt-28 pb-4">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-text-primary"
        >
          <ArrowLeft className="size-4" /> All projects
        </Link>
      </div>

      {/* Hero */}
      <header className="mx-auto max-w-4xl px-4 sm:px-6 pb-16">
        <Badge variant="outline" className="mb-5 border-violet-500/40 bg-violet-500/10 text-violet-300">
          Case Study · SaaS Platform
        </Badge>
        <h1 className="mb-6 font-display text-4xl font-bold leading-tight text-text-primary sm:text-5xl lg:text-6xl">
          Tour<span className="gradient-text">Ticketz</span>
        </h1>
        <p className="mb-8 max-w-2xl text-lg leading-relaxed text-text-secondary">
          A booking and ticketing platform for operators who sell a place on a schedule. It gives each
          one a branded storefront on their own domain, a booking engine that understands capacity, a
          walk-up sales desk sharing the same inventory, and a double-entry back office waiting behind
          a switch for the day the books start to matter.
        </p>
        <div className="mb-8 flex flex-wrap gap-2">
          {TECH.map((t) => (
            <span key={t} className="rounded-full border border-bg-border px-3 py-1 text-xs text-text-muted">
              {t}
            </span>
          ))}
        </div>
        <a
          href={LIVE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-blue/90"
        >
          Visit tourticketz.com <ArrowUpRight className="size-4" />
        </a>
      </header>

      {/* TL;DR */}
      <section className="border-y border-bg-border bg-bg-surface py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="mb-6 font-display text-sm font-semibold uppercase tracking-widest text-brand-blue">
            TL;DR
          </h2>
          <div className="divide-y divide-bg-border overflow-hidden rounded-2xl border border-bg-border">
            {TL_DR.map(({ label, value }) => (
              <div
                key={label}
                className="grid grid-cols-[100px_1fr] gap-4 bg-bg-base/60 px-5 py-4 sm:grid-cols-[150px_1fr]"
              >
                <span className="shrink-0 text-sm font-semibold text-text-muted">{label}</span>
                <span className="text-sm leading-relaxed text-text-secondary">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl space-y-20 px-4 py-16 sm:px-6">
        {/* At a glance */}
        <section>
          <SectionLabel>At a glance</SectionLabel>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {RESULTS.map(({ icon: Icon, label, value, desc }) => (
              <div key={label} className="rounded-2xl border border-bg-border bg-bg-surface p-5 text-center">
                <div className="mb-3 inline-flex size-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-300">
                  <Icon className="size-5" />
                </div>
                <p className="mb-1 font-display text-xl font-bold text-text-primary">{value}</p>
                <p className="mb-0.5 text-xs font-semibold text-text-secondary">{label}</p>
                <p className="text-xs text-text-muted">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Problem */}
        <section>
          <SectionLabel>The Problem</SectionLabel>
          <h2 className="mb-4 font-display text-2xl font-bold text-text-primary sm:text-3xl">
            Two bad options, and nothing in between
          </h2>
          <div className="prose-custom">
            <p>
              An operator selling timed experiences usually has two choices. Run it themselves — a
              spreadsheet of departures, a phone that rings during tours, a paper ticket book, and a
              cash box nobody reconciles until something is missing. Or list on a marketplace, which
              solves the selling but takes a cut of every booking, owns the customer relationship, and
              leaves the operator renting access to their own demand.
            </p>
            <p className="mt-3">
              Neither option gives them a shop. And the moment a business grows past one person, a
              second problem arrives that no booking widget addresses at all: the money. Who sold what,
              from which branch, on whose commission, into which drawer, and does the total at the end
              of the day actually mean anything.
            </p>
          </div>
        </section>

        {/* What we built */}
        <section>
          <SectionLabel>What We Built</SectionLabel>
          <h2 className="mb-4 font-display text-2xl font-bold text-text-primary sm:text-3xl">
            A shop, a desk, and the books behind them
          </h2>
          <div className="prose-custom mb-8">
            <p>
              TourTicketz is one platform with three surfaces. A{" "}
              <strong className="text-text-primary">public storefront</strong> each operator brands and
              publishes on their own domain. A{" "}
              <strong className="text-text-primary">sales desk</strong> the staff use for walk-ups,
              scanning and day-to-day operations. And a{" "}
              <strong className="text-text-primary">back office</strong> — ledger, cash, commissions,
              procurement, reporting and audit — that stays out of the way until it is switched on.
            </p>
            <p className="mt-3">
              Payments settle into the operator&apos;s own connected Stripe account rather than passing
              through us, and there is no per-booking fee on top. That single decision shapes the whole
              positioning: the operator owns the customer, the money and the domain, and pays a flat
              monthly fee for the software.
            </p>
          </div>
          {SHOTS.map((s) => (
            <Shot key={s.src} {...s} />
          ))}
        </section>

        {/* Highlights */}
        <section>
          <SectionLabel>Technical Highlights</SectionLabel>
          <h2 className="mb-8 font-display text-2xl font-bold text-text-primary sm:text-3xl">
            Eight decisions that shaped the build
          </h2>
          <div className="space-y-6">
            {HIGHLIGHTS.map(({ n, title, body }) => (
              <div key={n} className="flex gap-5 rounded-2xl border border-bg-border bg-bg-surface p-6">
                <span className="w-10 shrink-0 select-none font-display text-3xl font-bold text-violet-400/50">
                  {n}
                </span>
                <div>
                  <h3 className="mb-2 font-display text-base font-semibold text-text-primary">{title}</h3>
                  <p className="text-sm leading-relaxed text-text-secondary">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Stack */}
        <section>
          <SectionLabel>Architecture</SectionLabel>
          <h2 className="mb-6 font-display text-2xl font-bold text-text-primary sm:text-3xl">
            One monorepo, three deployables
          </h2>
          <div className="prose-custom mb-6">
            <p>
              The storefront, the operator app and the API ship from a single TypeScript monorepo,
              sharing a schema-validated contracts package and a domain layer so business rules live in
              exactly one place. Nothing about a sale is re-implemented per surface.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <StackCard
              title="Storefront"
              accent="text-violet-300"
              dot="bg-violet-400/60"
              items={[
                "Next.js App Router",
                "Multi-tenant routing per operator",
                "Custom domains per storefront",
                "Per-tenant SEO: sitemap, robots",
                "Cart, coupons, Stripe checkout",
              ]}
            />
            <StackCard
              title="Operator app"
              accent="text-brand-cyan"
              dot="bg-brand-cyan/60"
              items={[
                "Next.js + tRPC, end-to-end typed",
                "TanStack Query & Table",
                "Permission-driven RBAC per tenant",
                "PDF and Excel/CSV exports",
                "ESC/POS thermal receipt printing",
              ]}
            />
            <StackCard
              title="API & domain"
              accent="text-emerald-400"
              dot="bg-emerald-500/60"
              items={[
                "NestJS with OpenAPI docs",
                "Argon2 credentials + OAuth",
                "Redis for caching and jobs",
                "Object storage for media",
                "Transactional email delivery",
              ]}
            />
            <StackCard
              title="Data"
              accent="text-amber-400"
              dot="bg-amber-500/60"
              items={[
                "PostgreSQL via Prisma",
                "Double-entry ledger tables",
                "Append-only audit trail",
                "Idempotent money operations",
                "Dockerised, deployed from CI",
              ]}
            />
          </div>
        </section>

        {/* CTA */}
        <section className="rounded-2xl border border-brand-blue/20 bg-brand-blue/5 p-8 text-center">
          <h2 className="mb-3 font-display text-2xl font-bold text-text-primary">
            Want something like this built?
          </h2>
          <p className="mx-auto mb-6 max-w-lg text-text-secondary">
            We design and ship complete products — storefront, operations tooling and the accounting
            underneath — not just the screens on top.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact?service=web"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-blue px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-blue/90"
            >
              Talk to us about your project
            </Link>
            <a
              href={LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-bg-border px-6 py-3 text-sm font-semibold text-text-secondary transition-colors hover:border-brand-blue/40 hover:text-text-primary"
            >
              See it live <ArrowUpRight className="size-4" />
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand-blue">{children}</p>
  );
}

function StackCard({
  title,
  accent,
  dot,
  items,
}: {
  title: string;
  accent: string;
  dot: string;
  items: string[];
}) {
  return (
    <div className="rounded-2xl border border-bg-border bg-bg-surface p-5">
      <p className={`mb-3 text-xs font-semibold uppercase tracking-widest ${accent}`}>{title}</p>
      <ul className="space-y-1.5 text-sm text-text-secondary">
        {items.map((t) => (
          <li key={t} className="flex items-center gap-2">
            <span className={`size-1.5 shrink-0 rounded-full ${dot}`} />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Shot({
  src,
  w,
  h,
  alt,
  caption,
}: {
  src: string;
  w: number;
  h: number;
  alt: string;
  caption: string;
}) {
  return (
    <figure className="mb-8 overflow-hidden rounded-2xl border border-bg-border bg-bg-surface">
      <div className="flex items-center gap-2 border-b border-bg-border px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-red-500/70" />
        <span className="size-2.5 rounded-full bg-yellow-500/70" />
        <span className="size-2.5 rounded-full bg-green-500/70" />
        <span className="ml-2 font-mono text-xs text-text-muted">tourticketz.com</span>
      </div>
      <Image src={src} alt={alt} width={w} height={h} className="h-auto w-full" />
      <figcaption className="border-t border-bg-border px-5 py-3 text-xs text-text-muted">
        {caption}
      </figcaption>
    </figure>
  );
}
