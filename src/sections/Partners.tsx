import { FormEvent, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { PartnerItem, SiteContent } from '../content/content';
import { ArrowIcon } from '../components/anim/ArrowIcon';
import { Reveal } from '../components/anim/Reveal';
import { TextRollButton } from '../components/anim/TextRollButton';

interface PartnersProps {
  content: SiteContent;
}

function PartnerLogoSvg({ partner }: { partner: PartnerItem }) {
  switch (partner.logoVariant) {
    case 'boreal':
      return (
        <svg
          viewBox="0 0 220 64"
          className="h-[44px] w-auto max-w-[82%] text-[var(--ink)] lg:h-[56px]"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="24" cy="32" r="16" stroke="currentColor" strokeWidth="3" />
          <circle cx="38" cy="32" r="10" fill="currentColor" fillOpacity="0.22" />
          <text
            x="54"
            y="38"
            fill="currentColor"
            fontFamily="Inter Tight, sans-serif"
            fontSize="20"
            fontWeight="500"
            letterSpacing="-0.03em"
          >
            BOREAL
          </text>
        </svg>
      );
    case 'laurentian':
      return (
        <svg
          viewBox="0 0 230 64"
          className="h-[44px] w-auto max-w-[82%] text-[var(--ink)] lg:h-[56px]"
          fill="none"
          aria-hidden="true"
        >
          <rect x="8" y="16" width="14" height="32" fill="currentColor" />
          <rect x="26" y="24" width="14" height="24" stroke="currentColor" strokeWidth="2.5" />
          <text
            x="54"
            y="38"
            fill="currentColor"
            fontFamily="Inter Tight, sans-serif"
            fontSize="19"
            fontWeight="500"
            letterSpacing="-0.02em"
          >
            LAURENTIAN
          </text>
        </svg>
      );
    case 'atelier':
      return (
        <svg
          viewBox="0 0 220 64"
          className="h-[44px] w-auto max-w-[82%] text-[var(--ink)] lg:h-[56px]"
          fill="none"
          aria-hidden="true"
        >
          <polygon points="24,14 40,46 8,46" stroke="currentColor" strokeWidth="2.8" />
          <text
            x="54"
            y="38"
            fill="currentColor"
            fontFamily="Inter Tight, sans-serif"
            fontSize="19"
            fontWeight="500"
            letterSpacing="-0.02em"
          >
            ATELIER S.
          </text>
        </svg>
      );
    case 'nordic':
      return (
        <svg
          viewBox="0 0 220 64"
          className="h-[44px] w-auto max-w-[82%] text-[var(--ink)] lg:h-[56px]"
          fill="none"
          aria-hidden="true"
        >
          <path d="M10 44V20L36 44V20" stroke="currentColor" strokeWidth="3" />
          <text
            x="52"
            y="38"
            fill="currentColor"
            fontFamily="Inter Tight, sans-serif"
            fontSize="19"
            fontWeight="500"
            letterSpacing="-0.02em"
          >
            NORDIC GRID
          </text>
        </svg>
      );
  }
}

export function Partners({ content }: PartnersProps) {
  const { partners } = content;
  const [modalOpen, setModalOpen] = useState(false);
  const [org, setOrg] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedTier, setSelectedTier] = useState(partners.modal.tiers[0] ?? '');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSelectedTier(partners.modal.tiers[0] ?? '');
  }, [partners.modal.tiers]);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!org.trim() || !contactName.trim() || !validEmail) {
      setError(partners.modal.errorNote);
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section
      id="partners"
      aria-label={partners.heading}
      className="border-t border-black/10 bg-[var(--bg)] pt-[64px] pb-[72px] lg:pt-[96px] lg:pb-[110px]"
    >
      {/* Header Row */}
      <div className="nb-grid items-center">
        <div className="col-span-6 lg:col-span-6">
          <Reveal>
            <h3 className="type-h3 text-[var(--ink)]">{partners.heading}</h3>
          </Reveal>
        </div>

        <div className="col-span-6 flex lg:col-span-6 lg:justify-end">
          <Reveal delay={0.1}>
            <TextRollButton
              variant="dark"
              onClick={() => {
                setSubmitted(false);
                setError('');
                setModalOpen(true);
              }}
              icon={<ArrowIcon size={18} />}
              className="text-[1.6rem]"
            >
              {partners.ctaLabel}
            </TextRollButton>
          </Reveal>
        </div>
      </div>

      {/* 2-Up Grid of White Rounded Boxes (1:1 Desktop, 1:0.73 Mobile) */}
      <div className="nb-grid mt-[36px] lg:mt-[48px]">
        {partners.items.map((partner, index) => (
          <Reveal
            key={partner.id}
            delay={index * 0.08}
            className="col-span-3 lg:col-span-6"
          >
            <div
              aria-label={`${partner.name} — ${partner.tier}`}
              className="group flex aspect-[1/0.73] flex-col items-center justify-between rounded-[5px] bg-[var(--white)] p-[16px] transition-colors duration-200 hover:bg-[#fafafa] lg:aspect-square lg:p-[32px]"
            >
              <span className="type-small self-start text-[var(--muted)]">
                {partner.tier}
              </span>

              <div className="flex flex-1 items-center justify-center transition-transform duration-500 ease-[var(--ease-expo-out)] group-hover:scale-[1.03]">
                <PartnerLogoSvg partner={partner} />
              </div>

              <span className="type-small self-end text-[var(--muted)]">
                {partner.city}
              </span>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Partner Inquiry Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={partners.modal.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-[16px]"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-[560px] overflow-y-auto rounded-[5px] bg-[var(--white)] p-[24px] text-[var(--ink)] lg:p-[36px]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-[16px] border-b border-black/10 pb-[18px]">
              <div>
                <h3 className="type-h3 text-[var(--ink)]">{partners.modal.title}</h3>
                <p className="type-small mt-[8px] text-[var(--muted)]">
                  {partners.modal.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label={partners.modal.closeAria}
                className="flex h-[44px] w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-[5px] bg-[var(--bg)] text-[var(--ink)] transition-colors hover:bg-[var(--accent)]"
              >
                <X size={20} strokeWidth={2} />
              </button>
            </div>

            {submitted ? (
              <div className="mt-[24px] rounded-[5px] bg-[var(--ink)] p-[24px] text-[var(--white)]">
                <p className="text-[2rem] text-[var(--accent)]">
                  {partners.modal.successTitle}
                </p>
                <p className="mt-[10px] text-[1.6rem] leading-[1.35] text-[#d4d4d4]">
                  {partners.modal.successNote}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-[24px] flex flex-col gap-[16px]">
                <label className="flex flex-col gap-[6px]">
                  <span className="type-small text-[var(--ink)]">
                    {partners.modal.orgLabel}
                  </span>
                  <input
                    type="text"
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                    required
                    className="h-[46px] rounded-[5px] border border-black/20 bg-[var(--bg)] px-[14px] text-[1.6rem] text-[var(--ink)]"
                  />
                </label>

                <label className="flex flex-col gap-[6px]">
                  <span className="type-small text-[var(--ink)]">
                    {partners.modal.nameLabel}
                  </span>
                  <input
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    required
                    className="h-[46px] rounded-[5px] border border-black/20 bg-[var(--bg)] px-[14px] text-[1.6rem] text-[var(--ink)]"
                  />
                </label>

                <label className="flex flex-col gap-[6px]">
                  <span className="type-small text-[var(--ink)]">
                    {partners.modal.emailLabel}
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-[46px] rounded-[5px] border border-black/20 bg-[var(--bg)] px-[14px] text-[1.6rem] text-[var(--ink)]"
                  />
                </label>

                <div className="flex flex-col gap-[8px]">
                  <span className="type-small text-[var(--ink)]">
                    {partners.modal.tierLabel}
                  </span>
                  <div className="flex flex-wrap gap-[8px]">
                    {partners.modal.tiers.map((tierOption) => (
                      <button
                        key={tierOption}
                        type="button"
                        onClick={() => setSelectedTier(tierOption)}
                        className={`cursor-pointer rounded-[5px] px-[14px] py-[10px] text-[1.4rem] transition-colors ${
                          selectedTier === tierOption
                            ? 'bg-[var(--ink)] text-[var(--white)]'
                            : 'bg-[var(--bg)] text-[var(--ink)] hover:bg-black/10'
                        }`}
                      >
                        {tierOption}
                      </button>
                    ))}
                  </div>
                </div>

                {error && (
                  <p role="alert" className="type-small text-[#d12020]">
                    {error}
                  </p>
                )}

                <div className="mt-[8px]">
                  <TextRollButton
                    type="submit"
                    variant="dark"
                    icon={<ArrowIcon size={18} immediate />}
                    className="w-full justify-between text-[1.6rem]"
                  >
                    {partners.modal.submitLabel}
                  </TextRollButton>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
