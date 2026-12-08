import { FormEvent, useState } from 'react';
import { Locale, SiteContent } from '../content/content';
import { NorthboundLogo } from '../components/layout/NorthboundLogo';

interface FooterProps {
  content: SiteContent;
  locale: Locale;
  onToggleLocale: () => void;
  onOpenTickets: () => void;
  onNavigateHref: (href: string) => void;
}

export function Footer({
  content,
  locale,
  onToggleLocale,
  onOpenTickets,
  onNavigateHref,
}: FooterProps) {
  const { footer } = content;
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(
    null
  );

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) {
      setFeedback({ type: 'error', message: footer.newsletterError });
      return;
    }
    setFeedback({ type: 'success', message: footer.newsletterSuccess });
    setEmail('');
  };

  return (
    <footer
      id="footer"
      aria-label="Footer"
      className="bg-[var(--ink)] pt-[64px] pb-[40px] text-[var(--white)] lg:pt-[96px] lg:pb-[56px]"
    >
      <div className="nb-grid">
        {/* Left Column: Newsletter + Logo */}
        <div className="col-span-6 flex flex-col justify-between gap-[40px] lg:col-span-6">
          <div>
            <p className="type-small text-[var(--muted)]">{footer.newsletterHeading}</p>

            <form
              onSubmit={handleNewsletterSubmit}
              noValidate
              className="mt-[16px] flex flex-col gap-[12px] sm:flex-row"
            >
              <label className="sr-only" htmlFor="footer-newsletter-email">
                {footer.newsletterPlaceholder}
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={footer.newsletterPlaceholder}
                className="h-[52px] flex-1 rounded-[5px] border border-white/20 bg-white/5 px-[16px] text-[1.6rem] text-[var(--white)] placeholder:text-[var(--muted)]"
              />
              <button
                type="submit"
                className="h-[52px] cursor-pointer rounded-[5px] bg-[var(--white)] px-[24px] text-[1.6rem] whitespace-nowrap text-[var(--ink)] transition-colors duration-200 hover:bg-[var(--accent)] focus-visible:bg-[var(--accent)]"
              >
                {footer.newsletterSubmitLabel}
              </button>
            </form>

            {feedback && (
              <p
                role={feedback.type === 'error' ? 'alert' : 'status'}
                className={`type-small mt-[12px] ${
                  feedback.type === 'success' ? 'text-[var(--accent)]' : 'text-[#ff6b6b]'
                }`}
              >
                {feedback.message}
              </p>
            )}
          </div>

          <div className="flex items-center gap-[16px] pt-[12px]">
            <NorthboundLogo size={56} className="h-[52px] w-[52px] shrink-0" />
            <div>
              <p className="text-[2rem] tracking-[-0.02em] text-[var(--white)] uppercase">
                {content.meta.siteName}
              </p>
              <p className="type-small mt-[4px] text-[var(--muted)]">
                {content.meta.edition} · {content.meta.city}
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Gray Link Columns, Socials with Nudging Arrows, Language Toggle */}
        <div className="col-span-6 grid grid-cols-2 gap-[24px] sm:grid-cols-3 lg:col-span-6">
          {footer.columns.map((column) => (
            <div key={column.title}>
              <p className="type-small text-[var(--white)]">{column.title}</p>
              <ul className="mt-[16px] flex flex-col gap-[12px]">
                {column.links.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateHref(link.href);
                      }}
                      className="text-[1.6rem] text-[var(--muted)] transition-colors duration-200 hover:text-[var(--white)]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 flex flex-col justify-between gap-[24px] sm:col-span-1">
            <div>
              <p className="type-small text-[var(--white)]">{footer.socialHeading}</p>
              <ul className="mt-[16px] flex flex-col gap-[12px]">
                {footer.socialLinks.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateHref(social.href);
                      }}
                      className="group inline-flex items-center gap-[8px] text-[1.6rem] text-[var(--muted)] transition-colors duration-200 hover:text-[var(--white)]"
                    >
                      <span>{social.label}</span>
                      <svg
                        width={14}
                        height={14}
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                        className="transition-transform duration-300 ease-[var(--ease-expo-out)] group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
                      >
                        <path
                          d="M5 19L19 5M8 5H19V16"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="square"
                        />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="type-small text-[var(--muted)]">{footer.languageLabel}</p>
              <button
                type="button"
                onClick={onToggleLocale}
                aria-label={content.header.langToggleAria}
                className="mt-[8px] cursor-pointer rounded-[5px] border border-white/20 px-[14px] py-[8px] text-[1.4rem] text-[var(--white)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                {locale === 'en' ? 'English / Français' : 'Français / English'}
              </button>
            </div>
          </div>
        </div>

        {/* Big Peach-Gradient "Secure your seat at the table." CTA Block */}
        <div className="col-span-6 mt-[48px] lg:col-span-12 lg:mt-[72px]">
          <button
            type="button"
            data-cursor="cta"
            onClick={onOpenTickets}
            className="bg-grad-peach group flex w-full cursor-pointer flex-col justify-between gap-[24px] rounded-[5px] p-[28px] text-left text-[var(--white)] transition-transform duration-500 ease-[var(--ease-expo-out)] hover:scale-[0.995] sm:flex-row sm:items-end lg:p-[48px]"
          >
            <div>
              <p className="type-small uppercase tracking-[0.04em] text-white/85">
                {footer.megaCtaLabel}
              </p>
              <p className="mt-[12px] max-w-[14ch] text-[3.8rem] leading-[0.95] tracking-[-0.03em] text-[var(--white)] lg:text-[7.2rem]">
                {footer.megaCtaTitle}
              </p>
            </div>

            {/* Outlined diagonal arrow */}
            <div className="shrink-0 self-end">
              <svg
                width="72"
                height="72"
                viewBox="0 0 72 72"
                fill="none"
                aria-hidden="true"
                className="h-[52px] w-[52px] transition-transform duration-500 ease-[var(--ease-expo-out)] group-hover:translate-x-[6px] group-hover:-translate-y-[6px] lg:h-[76px] lg:w-[76px]"
              >
                <path
                  d="M14 58L58 14M24 14H58V48"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="square"
                />
              </svg>
            </div>
          </button>
        </div>

        {/* Bottom Legal Bar */}
        <div className="col-span-6 mt-[36px] flex flex-wrap items-center justify-between gap-[16px] border-t border-white/15 pt-[24px] lg:col-span-12">
          <p className="type-small text-[var(--muted)]">{footer.copyright}</p>
          <div className="flex flex-wrap gap-[20px]">
            {footer.legalLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHref(link.href);
                }}
                className="type-small text-[var(--muted)] transition-colors hover:text-[var(--white)]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
