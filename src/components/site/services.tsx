import * as React from "react";
import { ArrowUpRight, Check } from "lucide-react";

import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Reveal } from "@/components/ui/reveal";
import { SmartImage } from "@/components/ui/smart-image";
import { services, type Service } from "@/data/site";

export function Services() {
  const [selected, setSelected] = React.useState<Service | null>(null);

  return (
    <section id="services" className="section-pad relative overflow-hidden">
      {/* Мягкие световые пятна фона */}
      <div className="pointer-events-none absolute -left-40 top-24 h-96 w-96 rounded-full bg-blush/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-cream blur-3xl" />

      <div className="container relative">
        <SectionHeading
          eyebrow="Услуги"
          title="Выберите то, что нужно вашему бренду"
          description="Каждая услуга — отдельный формат работы. Можно взять что-то одно, а можно собрать всё вместе. Если не уверены, что подойдёт, — начните с комплексного продвижения."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.06} as="article">
              <div className="group flex h-full flex-col overflow-hidden rounded-4xl border border-white/70 bg-white/75 shadow-soft backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <SmartImage
                    src={service.image}
                    alt={service.title}
                    fallbackLabel={service.title}
                    className="transition-transform duration-1000 ease-out group-hover:scale-[1.08]"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/30 via-ink/5 to-transparent" />
                  <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-milk/90 text-ink shadow-soft backdrop-blur">
                    <service.icon
                      className="h-[18px] w-[18px]"
                      strokeWidth={1.6}
                    />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="font-display text-2xl leading-snug text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted-foreground">
                    {service.tagline}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {service.includes.slice(0, 3).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13.5px] text-cocoa"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-clay"
                          strokeWidth={2.5}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>

                  {/*
                    Здесь будет цена. Когда стоимость появится — заполните
                    поле `price` в src/data/site.ts и раскройте блок ниже:
                    {service.price && (
                      <p className="mt-5 font-display text-xl text-ink">
                        {service.price}
                      </p>
                    )}
                  */}

                  <Button
                    variant="soft"
                    className="mt-6 w-full"
                    onClick={() => setSelected(service)}
                  >
                    Подробнее
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <Dialog
        open={Boolean(selected)}
        onOpenChange={(open) => !open && setSelected(null)}
      >
        <DialogContent>
          {selected && (
            <>
              <div className="relative -mx-6 -mt-6 h-44 overflow-hidden sm:-mx-8 sm:-mt-8 sm:h-56">
                <SmartImage
                  src={selected.image}
                  alt={selected.title}
                  fallbackLabel={selected.title}
                />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-milk via-milk/10 to-transparent" />
              </div>

              <DialogHeader>
                <span className="eyebrow w-fit">
                  <selected.icon className="h-3.5 w-3.5" />
                  Услуга
                </span>
                <DialogTitle>{selected.title}</DialogTitle>
                <DialogDescription>{selected.description}</DialogDescription>
              </DialogHeader>

              <div className="rounded-3xl bg-cream/70 p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cocoa/70">
                  Что входит
                </p>
                <ul className="mt-3 grid gap-2.5">
                  {selected.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[15px] text-ink"
                    >
                      <Check
                        className="mt-1 h-3.5 w-3.5 shrink-0 text-clay"
                        strokeWidth={2.5}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-clay/15 pt-4 text-[13.5px] text-cocoa">
                  <span className="font-semibold">Кому подойдёт:</span>{" "}
                  {selected.goodFor}
                </p>
              </div>

              {/* Место под цену, пакеты и акции — добавляется позже */}

              <Button asChild size="lg" className="w-full">
                <a href="#brief" onClick={() => setSelected(null)}>
                  Выбрать услугу
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </Button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
