import * as React from "react";
import { motion } from "framer-motion";
import { Check, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { Reveal } from "@/components/ui/reveal";
import { services } from "@/data/site";

type BriefForm = {
  name: string;
  field: string;
  service: string;
  social: string;
  comment: string;
};

const emptyForm: BriefForm = {
  name: "",
  field: "",
  service: "",
  social: "",
  comment: "",
};

export function Brief() {
  const [form, setForm] = React.useState<BriefForm>(emptyForm);
  const [sent, setSent] = React.useState(false);

  const update =
    (key: keyof BriefForm) =>
    (
      event: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) =>
      setForm((prev) => ({ ...prev, [key]: event.target.value }));

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    /*
     * ПОДКЛЮЧЕНИЕ ОТПРАВКИ (на будущее).
     * Данные заявки уже собраны в объекте `form`. Чтобы они начали приходить,
     * достаточно добавить сюда один запрос, например:
     *
     *   await fetch("https://api.telegram.org/bot<TOKEN>/sendMessage", {
     *     method: "POST",
     *     headers: { "Content-Type": "application/json" },
     *     body: JSON.stringify({ chat_id: "<CHAT_ID>", text: JSON.stringify(form) }),
     *   });
     *
     * Подойдёт любой вариант: Telegram-бот, Formspree, Google Forms,
     * собственный бэкенд или почтовый сервис.
     */

    setSent(true);
  };

  return (
    <section id="brief" className="section-pad relative overflow-hidden bg-cream/70">
      <div className="pointer-events-none absolute -right-32 top-10 h-[420px] w-[420px] rounded-full bg-blush/35 blur-3xl" />

      <div className="container relative">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <span className="eyebrow">Заявка</span>
            <h2 className="mt-6 font-display text-4xl leading-[1.1] tracking-tight text-ink text-balance sm:text-5xl">
              Расскажите о своём проекте
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Несколько коротких вопросов — и я пойму, чем могу быть полезна.
              Не нужно формулировать задачу профессионально: пишите своими
              словами.
            </p>

            <ul className="mt-8 space-y-3.5">
              {[
                "Отвечаю по существу и без сложных терминов",
                "Предлагаю формат под ваш бюджет и задачи",
                "Первая консультация — просто разговор, без обязательств",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[15px] text-cocoa"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blush/70 text-ink">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="rounded-4xl border border-white/70 bg-white/80 p-6 shadow-lift backdrop-blur-sm sm:p-9">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="flex min-h-[420px] flex-col items-center justify-center text-center"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-blush/60 text-ink">
                    <Check className="h-7 w-7" strokeWidth={2.4} />
                  </span>
                  <h3 className="mt-6 font-display text-3xl text-ink">
                    Спасибо, {form.name || "друзья"}!
                  </h3>
                  <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
                    Форма уже готова к работе — приём заявок подключим вместе с
                    контактами. Пока можно написать Александре напрямую в
                    соцсетях, ссылки появятся в футере.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-7"
                    onClick={() => {
                      setForm(emptyForm);
                      setSent(false);
                    }}
                  >
                    Заполнить ещё раз
                  </Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <Label htmlFor="brief-name">Как вас зовут</Label>
                    <Input
                      id="brief-name"
                      name="name"
                      required
                      placeholder="Например, Динара"
                      value={form.name}
                      onChange={update("name")}
                    />
                  </div>

                  <div>
                    <Label htmlFor="brief-field">Сфера деятельности</Label>
                    <Input
                      id="brief-field"
                      name="field"
                      placeholder="Кофейня, студия маникюра, личный бренд…"
                      value={form.field}
                      onChange={update("field")}
                    />
                  </div>

                  <div>
                    <Label htmlFor="brief-service">Какая услуга нужна</Label>
                    <Select
                      id="brief-service"
                      name="service"
                      value={form.service}
                      onChange={update("service")}
                    >
                      <option value="">Пока не знаю — подскажите</option>
                      {services.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="brief-social">Ссылка на соцсети</Label>
                    <Input
                      id="brief-social"
                      name="social"
                      type="text"
                      inputMode="url"
                      placeholder="instagram.com/ваш_аккаунт"
                      value={form.social}
                      onChange={update("social")}
                    />
                  </div>

                  <div>
                    <Label htmlFor="brief-comment">Комментарий</Label>
                    <Textarea
                      id="brief-comment"
                      name="comment"
                      placeholder="Расскажите, что хотелось бы получить и к какому сроку"
                      value={form.comment}
                      onChange={update("comment")}
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    Отправить заявку
                    <Send className="h-4 w-4" />
                  </Button>

                  <p className="text-center text-[12.5px] leading-relaxed text-cocoa/60">
                    Нажимая кнопку, вы просто оставляете заявку — никаких
                    обязательств.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
