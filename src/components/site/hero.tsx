import { motion } from "framer-motion";
import { ArrowDown, MapPin, Play, Sparkles } from "lucide-react";

import AnimatedGradientBackground from "@/components/ui/animated-gradient-background";
import { Button } from "@/components/ui/button";
import { SmartImage } from "@/components/ui/smart-image";
import { heroStats, marqueeWords } from "@/data/site";

const ease = [0.25, 0.1, 0.25, 1] as const;

export function Hero() {
  return (
    <section id="hero" className="relative isolate overflow-hidden">
      {/* Пастельный анимированный градиент — фон первого экрана */}
      <AnimatedGradientBackground
        Breathing
        startingGap={130}
        breathingRange={9}
        animationSpeed={0.015}
        topOffset={12}
        gradientColors={[
          "#FFFFFF",
          "#FDFBF9",
          "#F7F1EA",
          "#F3E4E0",
          "#EBCBC6",
          "#DDBDB2",
          "#C9A294",
        ]}
        gradientStops={[0, 28, 45, 60, 74, 88, 100]}
        containerClassName="-z-10"
      />

      <div className="container relative pb-20 pt-32 sm:pt-36 lg:pb-28 lg:pt-44">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="text-center lg:text-left">
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
              className="eyebrow"
            >
              <MapPin className="h-3.5 w-3.5" />
              Астана · Казахстан
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.08, ease }}
              className="mt-6 font-display text-[2.6rem] leading-[1.05] tracking-tight text-ink text-balance sm:text-6xl lg:text-[4.25rem]"
            >
              Александра
              <span className="mt-1 block text-clay">
                SMM &amp; Visual Creator
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.16, ease }}
              className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-cocoa text-balance sm:text-xl lg:mx-0"
            >
              Создаю визуал, контент и продвижение, которые помогают брендам
              быть заметными.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.24, ease }}
              className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-muted-foreground lg:mx-0"
            >
              SMM-специалист из Астаны. Съёмка, монтаж, продвижение, таргет и
              создание визуального контента — в одном месте.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.32, ease }}
              className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center lg:justify-start"
            >
              <Button asChild size="lg">
                <a href="#services">
                  Посмотреть услуги
                  <ArrowDown className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#about">Обо мне</a>
              </Button>
            </motion.div>

            <motion.dl
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.4, ease }}
              className="mx-auto mt-12 grid max-w-md grid-cols-3 gap-4 lg:mx-0"
            >
              {heroStats.map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <dt className="font-display text-3xl text-ink sm:text-4xl">
                    {stat.value}
                  </dt>
                  <dd className="mt-1 text-xs leading-snug text-cocoa/80 sm:text-[13px]">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Визуальный акцент: портрет + фрагменты работ */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.2, ease }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border border-white/70 shadow-lift">
              <SmartImage
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1000&q=80"
                alt="Александра — SMM-специалист и визуальный креатор из Астаны"
                fallbackLabel="Портрет Александры"
                className="scale-105 transition-transform duration-1000 hover:scale-110"
              />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />
            </div>

            {/* Мини-коллаж из работ */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-4 bottom-10 hidden aspect-[3/4] w-28 overflow-hidden rounded-3xl border border-white/80 shadow-soft sm:block sm:w-32"
            >
              <SmartImage
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80"
                alt="Фрагмент предметной съёмки"
                fallbackLabel="Съёмка"
              />
            </motion.div>

            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.6,
              }}
              className="absolute -right-3 top-10 hidden aspect-square w-24 overflow-hidden rounded-3xl border border-white/80 shadow-soft sm:block sm:w-28"
            >
              <SmartImage
                src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80"
                alt="Фрагмент предметной съёмки для бьюти-бренда"
                fallbackLabel="Визуал"
              />
            </motion.div>

            <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-white/70 bg-milk/90 px-5 py-2.5 shadow-soft backdrop-blur-md">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blush/70 text-ink">
                <Play className="h-3 w-3 fill-current" />
              </span>
              <span className="text-[13px] font-medium text-ink">
                Reels · Съёмка · Таргет
              </span>
              <Sparkles className="h-3.5 w-3.5 text-clay" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Бегущая строка направлений */}
      <div className="relative border-y border-white/60 bg-white/40 py-4 backdrop-blur-sm">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap will-change-transform">
          {[...marqueeWords, ...marqueeWords].map((word, index) => (
            <span
              key={`${word}-${index}`}
              className="flex items-center gap-10 font-display text-lg italic text-cocoa/70 sm:text-xl"
            >
              {word}
              <span className="text-blush">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
