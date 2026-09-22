import { Quote } from "lucide-react";

import { SectionHeading } from "@/components/site/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { advantages } from "@/data/site";

export function WhyMe() {
  return (
    <section id="why" className="section-pad relative overflow-hidden bg-cream/60">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-powder/50 blur-3xl" />

      <div className="container relative">
        <SectionHeading
          eyebrow="Почему Александра"
          title="Подход, а не шаблон"
          description="Я не просто «веду соцсети». Я собираю для бренда цельный образ: как он выглядит, что говорит и кому это показывать."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {advantages.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 0.07}
              className={index === 0 ? "lg:row-span-2" : undefined}
            >
              <div
                className={`group flex h-full flex-col justify-between rounded-4xl border border-white/70 p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-lift sm:p-8 ${
                  index === 0
                    ? "bg-ink text-milk shadow-lift"
                    : "bg-white/80 shadow-soft backdrop-blur-sm"
                }`}
              >
                <div>
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-500 group-hover:rotate-6 ${
                      index === 0
                        ? "bg-milk/15 text-blush"
                        : "bg-powder/70 text-clay"
                    }`}
                  >
                    <Quote className="h-4 w-4" strokeWidth={1.8} />
                  </span>

                  <h3
                    className={`mt-6 font-display leading-snug ${
                      index === 0 ? "text-3xl sm:text-[2.1rem]" : "text-2xl"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-4 text-[15px] leading-relaxed ${
                      index === 0 ? "text-milk/75" : "text-muted-foreground"
                    }`}
                  >
                    {item.text}
                  </p>
                </div>

                <span
                  className={`mt-8 text-[11px] font-semibold uppercase tracking-[0.2em] ${
                    index === 0 ? "text-blush/70" : "text-cocoa/45"
                  }`}
                >
                  0{index + 1}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
