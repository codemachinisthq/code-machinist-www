import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { PORTFOLIO_ITEMS } from "@/lib/constants";

export function PortfolioTeaser() {
  return (
    <section className="py-24 sm:py-32 bg-bg-surface" aria-labelledby="portfolio-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-16 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
          <div>
            <Badge variant="outline" className="mb-4 border-brand-cyan/40 bg-brand-cyan/10 text-brand-cyan">
              Portfolio
            </Badge>
            <h2
              id="portfolio-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary"
            >
              Featured{" "}
              <span className="gradient-text">Projects</span>
            </h2>
          </div>
          <Button
            asChild
            variant="outline"
            className="border-bg-border bg-transparent text-text-secondary hover:text-text-primary hover:border-brand-blue/40 shrink-0"
          >
            <Link href="/projects">
              View All Work <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO_ITEMS.map((item, i) => (
            <ProjectCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
