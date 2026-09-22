import { ArrowUpRight, Heart, Image as ImageIcon, Wand2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SmartImage } from "@/components/ui/smart-image";

const traits = [
  { icon: Wand2, label: "Креатив и нестандартные идеи" },
  { icon: ImageIcon, label: "Эстетика и визуальная подача" },
  { icon: Heart, label: "Внимание к каждому бренду" },
];

export function About() {
  return (
    <section id="about" className="section-pad relative overflow-hidden">
      <div className="pointer-events-none absolute -right-40 top-10 h-[420px] w-[420px] rounded-full bg-blush/25 blur-3xl" />

      <div className="container relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="order-2 lg:order-1">
            <span className="eyebrow">Обо мне</span>

            <h2 className="mt-6 font-display text-4xl leading-[1.1] tracking-tight text-ink text-balance sm:text-5xl">
              Меня зовут Александра.
              <span className="block text-clay">Мне 21, я из Астаны.</span>
            </h2>

            <div className="mt-7 space-y-5 text-[16px] leading-relaxed text-muted-foreground">
              <p>
                Я занимаюсь SMM, визуальным контентом и продвижением. За время
                работы поняла главное: соцсети — это не про «красивые картинки
                ради красоты». Это инструмент, у которого всегда есть задача:
                привести клиентов, объяснить продукт, сделать бренд узнаваемым.
              </p>
              <p>
                Мне близки эстетика, внимание к деталям и поиск нестандартных
                решений. Я люблю момент, когда обычная идея превращается в
                контент, который хочется досмотреть, сохранить и показать
                друзьям.
              </p>
              <p>
                Работаю так, чтобы вам было спокойно: объясняю всё простым
                языком, без сложных терминов, и беру на себя организацию — от
                идеи до публикации.
              </p>
            </div>

            <ul className="mt-8 flex flex-wrap gap-2.5">
              {traits.map((trait) => (
                <li
                  key={trait.label}
                  className="flex items-center gap-2 rounded-full border border-blush/50 bg-white/70 px-4 py-2 text-[13px] text-cocoa backdrop-blur-sm"
                >
                  <trait.icon className="h-3.5 w-3.5 text-clay" />
                  {trait.label}
                </li>
              ))}
            </ul>

            <Button asChild size="lg" variant="outline" className="mt-9">
              <a href="#portfolio">
                Посмотреть работы
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Button>
          </Reveal>

          <Reveal delay={0.12} className="order-1 lg:order-2">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border border-white/70 shadow-lift">
                <SmartImage
                  src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=80"
                  alt="Александра за работой над визуальным контентом"
                  fallbackLabel="Александра за работой"
                  className="transition-transform duration-1000 hover:scale-105"
                />
              </div>

              <div className="absolute -bottom-6 -left-4 w-52 rounded-3xl border border-white/70 bg-milk/95 p-5 shadow-lift backdrop-blur-md sm:-left-8 sm:w-60">
                <p className="font-display text-lg leading-snug text-ink">
                  «Контент должен работать, а не просто существовать»
                </p>
                <p className="mt-2 text-[12px] uppercase tracking-[0.16em] text-cocoa/60">
                  Александра
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
