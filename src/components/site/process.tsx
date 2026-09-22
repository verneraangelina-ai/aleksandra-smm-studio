import { Reveal } from "@/components/ui/reveal";
import { processSteps } from "@/data/site";

export function Process() {
  return (
    <section
      id="process"
      className="section-pad relative overflow-hidden bg-ink text-milk"
    >
      <div className="pointer-events-none absolute -left-32 top-0 h-[400px] w-[400px] rounded-full bg-clay/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-[360px] w-[360px] rounded-full bg-rose/20 blur-3xl" />

      <div className="container relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-milk/20 bg-milk/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-blush backdrop-blur-sm">
              Как работаю
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-display text-4xl leading-[1.1] tracking-tight text-balance sm:text-5xl">
              Шесть простых шагов
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 text-base leading-relaxed text-milk/70 text-balance sm:text-lg">
              Вам не нужно разбираться в SMM — достаточно рассказать о своём
              деле. Остальное я беру на себя и на каждом этапе держу вас в
              курсе.
            </p>
          </Reveal>
        </div>

        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.06} as="li">
              <div className="group relative h-full overflow-hidden rounded-4xl border border-milk/12 bg-milk/[0.06] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-blush/40 hover:bg-milk/10 sm:p-8">
                <span className="font-display text-5xl text-blush/35 transition-colors duration-500 group-hover:text-blush/60">
                  {step.number}
                </span>
                <h3 className="mt-4 font-display text-2xl leading-snug">
                  {step.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-milk/65">
                  {step.text}
                </p>

                <span className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-blush/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
