import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Fingerprint, Globe, KeyRound, Puzzle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { generatePageMetadata } from "@/lib/seo";

export const metadata: Metadata = generatePageMetadata({
  title: "PassBangla — Case Study",
  description:
    "A team password manager built in Bengali and English: encrypted vault storage, passkeys and TOTP, server-enforced MFA, granular role-based access, plus a browser extension and installable PWA.",
  path: "/projects/passbangla",
});

const LIVE_URL = "https://passbangla.com";

const TECH = [
  "Next.js",
  "TypeScript",
  "tRPC",
  "Prisma",
  "PostgreSQL",
  "Redis",
  "WebAuthn",
  "Web Crypto",
  "WXT",
  "i18next",
];

const RESULTS = [
  { icon: KeyRound, label: "Vault storage", value: "AES-256-GCM", desc: "Authenticated and versioned at rest" },
  { icon: Fingerprint, label: "Sign-in", value: "Passkeys", desc: "WebAuthn, TOTP and enforced MFA" },
  { icon: Globe, label: "Interface", value: "বাংলা + EN", desc: "Bilingual from the ground up" },
  { icon: Puzzle, label: "Reach", value: "Web · PWA · ext", desc: "Chrome and Firefox extension" },
];

const TL_DR = [
  {
    label: "Product",
    value:
      "A password manager for teams — an encrypted vault with sharing, TOTP codes, password history, breach monitoring and scheduled rotation, reachable from the web, an installable PWA and a browser extension.",
  },
  {
    label: "Problem",
    value:
      "Small teams share credentials over chat and spreadsheets because the serious tools are priced and written for somewhere else. Nothing in this market speaks Bengali, and a security product nobody can read in their own language does not get adopted.",
  },
  {
    label: "Approach",
    value:
      "Build the vault properly first — authenticated encryption, per-owner key derivation, passkeys, server-enforced MFA and granular roles — then put a fully bilingual interface on top of it rather than translating one later.",
  },
  {
    label: "Hardest part",
    value:
      "Getting the cryptography and the access control right, and then being able to change them safely: ciphertext is versioned so the scheme can be upgraded without a big-bang migration or a day of unreadable data.",
  },
  {
    label: "Stack",
    value: "Next.js · TypeScript · tRPC · Prisma · PostgreSQL · Redis · WebAuthn · WXT",
  },
];

const HIGHLIGHTS = [
  {
    n: "01",
    title: "Versioned ciphertext, so crypto can be changed later",
    body:
      "Every stored secret carries a scheme version in the ciphertext itself. New records are written with authenticated AES-256-GCM, while the decrypt path stays version-aware and can still read everything written before it. Cryptography always needs upgrading eventually; designing for that on day one is the difference between a migration and an outage.",
  },
  {
    n: "02",
    title: "Keys derived per owner, and kept apart by purpose",
    body:
      "Vault keys are derived with PBKDF2-SHA256 at 100,000 iterations and scoped per owner, so one derived key never covers the whole table. Integration credentials — outbound mail settings, for example — are encrypted with an entirely separate key, so a compromise in one area does not cascade into the vault.",
  },
  {
    n: "03",
    title: "MFA enforced in the API, not the router",
    body:
      "A client-side redirect to a verification screen is a suggestion, not a control — anyone can skip it by calling the API directly. Verification state is carried in the tRPC context instead, and the permission check itself refuses to run for a session that has not completed MFA. The enforcement lives where the data actually is.",
  },
  {
    n: "04",
    title: "Codes that resist guessing",
    body:
      "A six-digit code is only a million guesses if you are allowed to make them. Verification caps failed attempts and compares codes in constant time, so neither brute force nor response-timing gives an attacker a way in.",
  },
  {
    n: "05",
    title: "Recovery without a back door",
    body:
      "Account recovery is where password managers quietly betray their users. Answering security questions does not reset anything by itself — it mints a single-use, expiring token bound to that one account, and the reset consumes it. No client-supplied identity is trusted anywhere in the flow.",
  },
  {
    n: "06",
    title: "Passkeys alongside passwords",
    body:
      "WebAuthn is wired in through SimpleWebAuthn, so a member can register a platform authenticator and sign in with a fingerprint or device PIN instead of typing the one password that guards all the others. TOTP secrets live in the same vault, encrypted like everything else.",
  },
  {
    n: "07",
    title: "Sharing that expires on its own",
    body:
      "Temporary shares are 256-bit tokens from a cryptographic RNG, with expiry and a maximum use count enforced on access rather than merely displayed. A shared credential that stays live forever is just a slower leak.",
  },
  {
    n: "08",
    title: "Bilingual by construction, not by translation",
    body:
      "The whole interface exists in Bengali and English, with the copy in resource files from the start rather than extracted from hard-coded strings later. For the market this is built for, that is not a nice-to-have — a security tool people cannot read in their own language is a security tool people work around.",
  },
];

const SHOTS = [
  {
    src: "/projects/passbangla/hero.png",
    w: 2880,
    h: 1800,
    alt: "PassBangla landing page with the headline 'Enterprise Password Management Made Simple' and a shield lock mark",
    caption: "The product positions on one idea: a serious vault that a small team can actually adopt.",
  },
  {
    src: "/projects/passbangla/features.png",
    w: 2880,
    h: 2460,
    alt: "Feature grid covering secure storage, breach detection, team collaboration, password history, advanced search, secure sharing, auto rotation, security alerts and TOTP code generation",
    caption: "Ten modules — the vault itself, then everything a team needs around it.",
  },
  {
    src: "/projects/passbangla/platforms.png",
    w: 2880,
    h: 1900,
    alt: "Platforms section showing the web app, a mobile PWA for iOS and Android, and browser extensions for Chrome and Firefox",
    caption: "One core, three surfaces: web app, installable PWA, and a Chrome/Firefox extension.",
  },
];

export default function PassBanglaCaseStudy() {
  return (
    <main className="min-h-screen bg-bg-base text-text-primary">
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
        <Badge variant="outline" className="mb-5 border-fuchsia-500/40 bg-fuchsia-500/10 text-fuchsia-300">
          Case Study · Security Product
        </Badge>
        <h1 className="mb-6 font-display text-4xl font-bold leading-tight text-text-primary sm:text-5xl lg:text-6xl">
          Pass<span className="gradient-text">Bangla</span>
        </h1>
        <p className="mb-8 max-w-2xl text-lg leading-relaxed text-text-secondary">
          A password manager for teams, built in Bengali and English. An encrypted vault with sharing,
          TOTP codes, history and breach monitoring — reached from a web app, an installable PWA, or a
          browser extension — with passkeys, server-enforced MFA and granular roles underneath it.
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
          Visit passbangla.com <ArrowUpRight className="size-4" />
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
                <div className="mb-3 inline-flex size-10 items-center justify-center rounded-xl bg-fuchsia-500/10 text-fuchsia-300">
                  <Icon className="size-5" />
                </div>
                <p className="mb-1 font-display text-lg font-bold text-text-primary">{value}</p>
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
            The credentials are in the group chat
          </h2>
          <div className="prose-custom">
            <p>
              Ask a small team where the shared logins live and the honest answer is usually a chat
              thread, a spreadsheet, or one person&apos;s head. Everyone knows it is wrong. The tools
              that fix it are priced per seat in dollars, written for security departments that do not
              exist here, and presented entirely in English.
            </p>
            <p className="mt-3">
              So the brief was narrower than &quot;build a password manager&quot;. It was: build one a
              team in Bangladesh will actually adopt — one whose interface reads naturally in Bengali,
              which works on a phone without an app store, and which is still built to the standard a
              vault has to meet, because a password manager that is merely convenient is worse than
              none at all.
            </p>
          </div>
        </section>

        {/* What we built */}
        <section>
          <SectionLabel>What We Built</SectionLabel>
          <h2 className="mb-4 font-display text-2xl font-bold text-text-primary sm:text-3xl">
            A vault, and three ways to reach it
          </h2>
          <div className="prose-custom mb-8">
            <p>
              The core is an encrypted vault with the machinery a team needs around it: role-based
              access, secure sharing with expiry, password history, breach monitoring, scheduled
              rotation, alerts for weak and duplicated entries, and TOTP codes stored beside the
              credentials they protect.
            </p>
            <p className="mt-3">
              That core is reached three ways — a full web app, an installable PWA with offline access
              for phones, and a browser extension for Chrome and Firefox built with WXT. Access control
              runs through granular permissions on five roles, enforced in the API rather than in the
              interface.
            </p>
          </div>
          {SHOTS.map((s) => (
            <Shot key={s.src} {...s} />
          ))}
        </section>

        {/* Highlights */}
        <section>
          <SectionLabel>Engineering Notes</SectionLabel>
          <h2 className="mb-8 font-display text-2xl font-bold text-text-primary sm:text-3xl">
            Eight decisions a vault has to get right
          </h2>
          <div className="space-y-6">
            {HIGHLIGHTS.map(({ n, title, body }) => (
              <div key={n} className="flex gap-5 rounded-2xl border border-bg-border bg-bg-surface p-6">
                <span className="w-10 shrink-0 select-none font-display text-3xl font-bold text-fuchsia-400/50">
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
            One typed core, three clients
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <StackCard
              title="Web app"
              accent="text-fuchsia-300"
              dot="bg-fuchsia-400/60"
              items={[
                "Next.js App Router",
                "tRPC, end-to-end typed",
                "TanStack Query & Virtual",
                "Radix primitives, theming",
                "i18next — Bengali & English",
              ]}
            />
            <StackCard
              title="Security"
              accent="text-emerald-400"
              dot="bg-emerald-500/60"
              items={[
                "AES-256-GCM, versioned at rest",
                "PBKDF2-SHA256, per-owner keys",
                "WebAuthn passkeys, TOTP, MFA",
                "Granular RBAC over five roles",
                "Rate-limited, constant-time checks",
              ]}
            />
            <StackCard
              title="Extension & PWA"
              accent="text-brand-cyan"
              dot="bg-brand-cyan/60"
              items={[
                "WXT — Chrome and Firefox",
                "Background + content scripts",
                "Scoped host permissions",
                "Installable PWA, offline access",
                "Autofill from the vault",
              ]}
            />
            <StackCard
              title="Data & platform"
              accent="text-amber-400"
              dot="bg-amber-500/60"
              items={[
                "PostgreSQL via Prisma",
                "Redis for sessions and limits",
                "Multi-tenant isolation",
                "Email and SMS delivery",
                "Deployed on Vercel",
              ]}
            />
          </div>
        </section>

        {/* CTA */}
        <section className="rounded-2xl border border-brand-blue/20 bg-brand-blue/5 p-8 text-center">
          <h2 className="mb-3 font-display text-2xl font-bold text-text-primary">
            Building something that holds secrets?
          </h2>
          <p className="mx-auto mb-6 max-w-lg text-text-secondary">
            We build products where the security model is designed first and reviewed properly —
            encryption, access control, recovery flows and all the awkward parts in between.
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
        <span className="ml-2 font-mono text-xs text-text-muted">passbangla.com</span>
      </div>
      <Image src={src} alt={alt} width={w} height={h} className="h-auto w-full" />
      <figcaption className="border-t border-bg-border px-5 py-3 text-xs text-text-muted">
        {caption}
      </figcaption>
    </figure>
  );
}
