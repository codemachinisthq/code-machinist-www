import type { Metadata } from "next";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { CtaSection } from "@/components/home/CtaSection";
import { PORTFOLIO_ITEMS } from "@/lib/constants";
import { generatePageMetadata } from "@/lib/seo";

export const metadata: Metadata = generatePageMetadata({
  title: "Our Work",
  description:
    "Products and tools we have designed, built and shipped — booking platforms, chat-based operations consoles, browser extensions and desktop agents.",
  path: "/projects",
});

export default function ProjectsPage() {
  const caseStudies = PORTFOLIO_ITEMS.filter((p) => p.slug);
  const capabilities = PORTFOLIO_ITEMS.filter((p) => !p.slug);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-bg-base py-20 sm:py-28" aria-labelledby="projects-hero-heading">
        <div
          className="absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 50% -10%, rgba(59,130,246,0.15) 0%, transparent 70%)",
          }}
        />
        <div className="absolute inset-0 bg-grid opacity-20" aria-hidden="true" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h1
            id="projects-hero-heading"
            className="mb-6 font-display text-4xl font-bold text-text-primary sm:text-5xl lg:text-6xl"
          >
            Things We&apos;ve{" "}
            <span className="gradient-text">Actually Shipped</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-text-secondary sm:text-xl">
            Complete products and the tooling around them — from the storefront a customer sees to the
            ledger nobody talks about until it matters.
          </p>
        </div>
      </section>

      {/* Case studies */}
      {caseStudies.length > 0 && (
        <section className="bg-bg-surface py-20 sm:py-24" aria-labelledby="case-studies-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-10">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand-blue">
                Case studies
              </p>
              <h2
                id="case-studies-heading"
                className="font-display text-2xl font-bold text-text-primary sm:text-3xl"
              >
                Products we designed, built and shipped
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {caseStudies.map((item, i) => (
                <ProjectCard key={item.id} item={item} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Capabilities */}
      {capabilities.length > 0 && (
        <section className="bg-bg-base py-20 sm:py-24" aria-labelledby="capabilities-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-10">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand-cyan">
                What else we build
              </p>
              <h2
                id="capabilities-heading"
                className="mb-3 font-display text-2xl font-bold text-text-primary sm:text-3xl"
              >
                Tooling that runs quietly in the background
              </h2>
              <p className="max-w-2xl text-text-secondary">
                Not every job is a whole platform. A good part of our work is the smaller pieces that
                take a manual routine off someone&apos;s desk.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((item, i) => (
                <ProjectCard key={item.id} item={item} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaSection />
    </>
  );
}
