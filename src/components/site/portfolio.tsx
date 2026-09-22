import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { SectionHeading } from "@/components/site/section-heading";
import { SmartImage } from "@/components/ui/smart-image";
import { cn } from "@/lib/utils";
import {
  portfolioCategories,
  portfolioItems,
  type PortfolioCategory,
} from "@/data/site";

export function Portfolio() {
  const [filter, setFilter] = React.useState<PortfolioCategory>("Все");

  const visible =
    filter === "Все"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === filter);

  return (
    <section id="portfolio" className="section-pad relative overflow-hidden">
      <div className="pointer-events-none absolute -left-40 bottom-20 h-96 w-96 rounded-full bg-powder/40 blur-3xl" />

      <div className="container relative">
        <SectionHeading
          eyebrow="Портфолио"
          title="Работы и форматы"
          description="Галерея пополняется. Здесь будут съёмки, Reels, оформленные аккаунты и рекламные кампании — чтобы вы могли выбрать то, что откликается именно вам."
        />

        {/* Фильтры категорий */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {portfolioCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              className={cn(
                "relative rounded-full px-5 py-2.5 text-[13.5px] font-medium transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                filter === category
                  ? "text-milk"
                  : "border border-clay/25 bg-white/60 text-cocoa backdrop-blur-sm hover:border-clay/50 hover:text-ink",
              )}
            >
              {filter === category && (
                <motion.span
                  layoutId="portfolio-filter"
                  className="absolute inset-0 rounded-full bg-ink"
                  transition={{ type: "spring", stiffness: 360, damping: 32 }}
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          ))}
        </div>

        {/* Галерея с разной высотой карточек — не обычная сетка */}
        <motion.div
          layout
          className="mt-10 grid auto-rows-[220px] grid-cols-1 gap-4 [grid-auto-flow:dense] sm:auto-rows-[240px] sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((item, index) => (
              <motion.figure
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.04,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                className={cn(
                  "group relative overflow-hidden rounded-4xl border border-white/70 shadow-soft",
                  item.tall && "sm:row-span-2",
                  item.wide && "sm:col-span-2",
                )}
              >
                <SmartImage
                  src={item.image}
                  alt={item.title}
                  fallbackLabel={item.title}
                  className="transition-transform duration-1000 ease-out group-hover:scale-[1.07]"
                />

                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />

                <span className="absolute left-4 top-4 rounded-full bg-milk/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink backdrop-blur">
                  {item.category}
                </span>

                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 sm:p-6">
                  <span className="translate-y-1 transition-transform duration-500 group-hover:translate-y-0">
                    <span className="block font-display text-xl leading-snug text-milk">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-[12.5px] text-milk/70">
                      {item.meta}
                    </span>
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-milk/90 text-ink opacity-0 transition-all duration-500 group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-8 text-center text-[13.5px] text-cocoa/60">
          Это демонстрационные карточки — реальные кейсы появятся здесь совсем
          скоро.
        </p>
      </div>
    </section>
  );
}
