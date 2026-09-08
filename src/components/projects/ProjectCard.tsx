"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { PortfolioItem } from "@/lib/types";

/**
 * One project card. Shared by the home-page teaser and the /projects index so the
 * two can never drift apart.
 */
export function ProjectCard({ item, index = 0 }: { item: PortfolioItem; index?: number }) {
  const href = item.link ?? (item.slug ? `/projects/${item.slug}` : null);

  const Wrapper = href
    ? ({ children }: { children: React.ReactNode }) => (
        <Link href={href} className="block h-full">
          {children}
        </Link>
      )
    : ({ children }: { children: React.ReactNode }) => <>{children}</>;

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: 0.05 + index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group relative overflow-hidden rounded-2xl border border-bg-border bg-bg-base"
    >
      <Wrapper>
        <div className="relative h-52 overflow-hidden">
          {item.previewImage ? (
            <>
              <Image
                src={item.previewImage}
                alt={`${item.title} preview`}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className={`absolute inset-0 bg-linear-to-br ${item.gradient} opacity-20`} />
            </>
          ) : (
            <>
              <div
                className={`absolute inset-0 bg-linear-to-br ${item.gradient} opacity-70 transition-opacity duration-300 group-hover:opacity-90`}
              />
              <div className="absolute inset-0 bg-dots opacity-30" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-3xl font-bold text-white/20 select-none">
                  {item.title[0]}
                </span>
              </div>
            </>
          )}
          {href && (
            <div className="absolute inset-0 flex items-center justify-center bg-bg-base/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span className="flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-text-primary backdrop-blur-sm">
                {item.slug ? "Read Case Study" : "View Project"} <ArrowUpRight className="size-4" />
              </span>
            </div>
          )}
        </div>

        <div className="p-5">
          <div className="mb-2 flex items-center justify-between gap-2">
            <Badge variant="secondary" className="bg-bg-elevated text-xs text-text-muted">
              {item.category}
            </Badge>
            {item.slug && (
              <span className="flex items-center gap-1 text-xs font-medium text-brand-blue">
                Case Study <ArrowUpRight className="size-3" />
              </span>
            )}
          </div>
          <h3 className="mb-2 font-display text-base font-semibold text-text-primary">
            {item.title}
          </h3>
          <p className="mb-4 text-sm leading-relaxed text-text-secondary">{item.description}</p>
          <div className="flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-bg-border px-2.5 py-0.5 text-xs text-text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Wrapper>
    </motion.article>
  );
}
