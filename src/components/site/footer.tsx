import { MapPin, MessageCircle, Music2, Send } from "lucide-react";

import { Reveal } from "@/components/ui/reveal";

/** В lucide-react нет бренд-иконок, поэтому Instagram рисуем вручную. */
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * Контакты пока не заполнены — это места под будущие ссылки.
 * Когда они появятся, замените `href: "#"` на реальный адрес
 * и уберите `disabled: true`.
 */
const socials = [
  { label: "Instagram", icon: InstagramIcon, href: "#", disabled: true },
  { label: "TikTok", icon: Music2, href: "#", disabled: true },
  { label: "WhatsApp", icon: MessageCircle, href: "#", disabled: true },
  { label: "Telegram", icon: Send, href: "#", disabled: true },
];

const navItems = [
  { label: "Главная", href: "#hero" },
  { label: "Услуги", href: "#services" },
  { label: "Обо мне", href: "#about" },
  { label: "Портфолио", href: "#portfolio" },
  { label: "Как работаю", href: "#process" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-milk">
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[640px] -translate-x-1/2 rounded-full bg-powder/50 blur-3xl" />

      <div className="container relative py-14 sm:py-16">
        <Reveal>
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="font-display text-3xl leading-tight text-ink sm:text-4xl">
                Александра
                <span className="block text-clay">SMM &amp; Visual Creator</span>
              </p>
              <p className="mt-4 flex items-center gap-2 text-[15px] text-cocoa">
                <MapPin className="h-4 w-4 text-clay" />
                Астана
              </p>
            </div>

            <nav className="flex flex-wrap gap-x-6 gap-y-3">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-[15px] text-cocoa transition-colors hover:text-ink"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cocoa/60">
                Скоро здесь будут контакты
              </p>
              <ul className="mt-4 flex gap-2.5">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      aria-label={social.label}
                      aria-disabled={social.disabled}
                      title={`${social.label} — скоро`}
                      onClick={(event) =>
                        social.disabled && event.preventDefault()
                      }
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-clay/25 bg-white/70 text-cocoa transition-all duration-300 hover:-translate-y-0.5 hover:border-clay/60 hover:text-ink"
                    >
                      <social.icon className="h-4 w-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-[13px] text-cocoa/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Александра · SMM &amp; Visual Creator</p>
          <p>Астана, Казахстан</p>
        </div>
      </div>
    </footer>
  );
}
