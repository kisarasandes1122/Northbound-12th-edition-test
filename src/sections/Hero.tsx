import { useState } from 'react';
import { SiteContent } from '../content/content';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ArrowIcon } from '../components/anim/ArrowIcon';
import { Reveal } from '../components/anim/Reveal';
import { SplitHeading } from '../components/anim/SplitHeading';
import { ResponsivePicture } from '../components/common/ResponsivePicture';
import { GenerativeCanvas } from '../components/hero/GenerativeCanvas';
import { NorthboundLogo } from '../components/layout/NorthboundLogo';

interface HeroProps {
  content: SiteContent;
  onOpenTickets: () => void;
}

export function Hero({ content, onOpenTickets }: HeroProps) {
  const [heroImgError, setHeroImgError] = useState(false);
  const reducedMotion = useReducedMotion();

  return (
    <section id="hero" aria-label={content.hero.sectionAria} className="pt-[12px] pb-[24px]">
      <div className="nb-grid">
        {/* ROW 1: Giant white type over Black Block, Peach Square, and Blue Panel with Logo */}
        <div className="col-span-6 lg:col-span-12">
          <div className="relative grid grid-cols-6 gap-[24px] lg:grid-cols-12">
            {/* Black Block */}
            <div className="col-span-6 flex min-h-[210px] flex-col justify-between rounded-[5px] bg-[var(--ink)] p-[20px] lg:col-span-6 lg:min-h-[420px] lg:p-[28px]">
              <h1 className="sr-only">
                {`${content.meta.siteName} ${content.hero.headlineLines[2]} — ${content.hero.editionTag}`}
              </h1>
              <p className="type-small text-[var(--muted)]">{content.hero.editionTag}</p>
              <div aria-hidden="true" className="lg:hidden">
                <SplitHeading as="div" immediate className="type-h1 text-[var(--white)] uppercase">
                  {content.hero.headlineLines[0]}
                </SplitHeading>
                <SplitHeading
                  as="div"
                  immediate
                  delay={0.08}
                  className="type-h1 text-[var(--white)] uppercase"
                >
                  {content.hero.headlineLines[1]}
                </SplitHeading>
              </div>
            </div>

            {/* Peach Square (slide-in intro wrapper) */}
            <div className="col-span-3 overflow-hidden rounded-[5px] lg:col-span-3">
              <div
                data-intro-panel="peach"
                className={`bg-grad-peach flex aspect-square h-full w-full items-end rounded-[5px] p-[16px] lg:aspect-auto lg:min-h-[420px] lg:p-[28px] ${
                  reducedMotion ? '' : 'nb-intro-panel'
                }`}
              >
                <span className="type-h3 text-[var(--white)] lg:hidden">
                  {content.hero.headlineLines[2]}
                </span>
              </div>
            </div>

            {/* Blue Panel with Overlapping Red/Magenta Circles SVG Logo */}
            <div className="col-span-3 overflow-hidden rounded-[5px] lg:col-span-3">
              <div
                data-intro-panel="blue"
                className={`bg-grad-blue flex aspect-square h-full w-full items-center justify-center rounded-[5px] p-[16px] lg:aspect-auto lg:min-h-[420px] lg:p-[28px] ${
                  reducedMotion ? '' : 'nb-intro-panel-delay'
                }`}
              >
                <NorthboundLogo
                  size={148}
                  className="h-[96px] w-[96px] lg:h-[160px] lg:w-[160px]"
                />
              </div>
            </div>

            {/* Desktop Giant White Type Spanning Black Block & Peach Square */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden flex-col justify-end p-[28px] lg:flex"
            >
              <SplitHeading
                as="div"
                immediate
                delay={0.45}
                className="type-h1 text-[var(--white)] uppercase"
              >
                {content.hero.headlineLines[0]}
              </SplitHeading>
              <div className="flex items-baseline gap-[24px]">
                <SplitHeading
                  as="div"
                  immediate
                  delay={0.55}
                  className="type-h1 text-[var(--white)] uppercase"
                >
                  {content.hero.headlineLines[1]}
                </SplitHeading>
                <SplitHeading
                  as="div"
                  immediate
                  delay={0.65}
                  className="type-h3 pb-[14px] text-[var(--white)] uppercase"
                >
                  {content.hero.headlineLines[2]}
                </SplitHeading>
              </div>
            </div>
          </div>
        </div>

        {/* ROW 2: Second Giant Block with Date + GET PASSES Mega Button */}
        <div className="col-span-6 flex min-h-[160px] flex-col justify-between rounded-[5px] bg-[var(--white)] p-[20px] lg:col-span-8 lg:min-h-[240px] lg:p-[28px]">
          <SplitHeading
            as="h2"
            immediate
            delay={0.6}
            className="type-h2 tabular-nums text-[var(--ink)] uppercase"
          >
            {content.hero.dateBlockTitle}
          </SplitHeading>
          <Reveal immediate delay={0.7}>
            <p className="type-small mt-[16px] text-[var(--muted-light)]">
              {content.hero.dateBlockLocation}
            </p>
          </Reveal>
        </div>

        <div className="col-span-6 lg:col-span-4">
          <button
            type="button"
            data-cursor="cta"
            onClick={onOpenTickets}
            className="group relative flex min-h-[130px] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[5px] bg-[var(--accent)] p-[20px] text-left text-[var(--ink)] transition-colors duration-300 lg:h-full lg:min-h-[240px] lg:p-[28px]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-[var(--ink)] transition-transform duration-400 ease-[var(--ease-expo-out)] group-hover:scale-y-100 group-focus-visible:scale-y-100"
            />
            <div className="relative z-10 flex w-full items-start justify-between">
              <span className="type-small uppercase tracking-[0.04em] transition-colors duration-300 group-hover:text-[var(--accent)]">
                {content.meta.city}
              </span>
              <ArrowIcon
                size={32}
                immediate
                strokeWidth={2}
                className="transition-all duration-300 group-hover:translate-x-[4px] group-hover:-translate-y-[4px] group-hover:text-[var(--accent)]"
              />
            </div>

            <div className="relative z-10 mt-[24px] overflow-hidden">
              <span className="block text-[clamp(2.4rem,8.5vw,3.4rem)] leading-[0.95] tracking-[-0.03em] uppercase transition-transform duration-400 ease-[var(--ease-expo-out)] group-hover:-translate-y-full lg:text-[4.6rem]">
                {content.hero.megaCtaLabel}
              </span>
              <span
                aria-hidden="true"
                className="absolute inset-0 block translate-y-full text-[clamp(2.4rem,8.5vw,3.4rem)] leading-[0.95] tracking-[-0.03em] text-[var(--accent)] uppercase transition-transform duration-400 ease-[var(--ease-expo-out)] group-hover:translate-y-0 lg:text-[4.6rem]"
              >
                {content.hero.megaCtaLabel}
              </span>
            </div>
          </button>
        </div>

        {/* ROW 3: Dark Mission Box + Muted Looping Generative Canvas & Visual Stage */}
        <article
          id="hero-mission"
          className="col-span-6 flex min-h-[280px] flex-col justify-between rounded-[5px] bg-[var(--ink)] p-[24px] text-[var(--white)] lg:col-span-5 lg:min-h-[420px] lg:p-[32px]"
        >
          <Reveal immediate delay={0.2}>
            <p className="type-small text-[var(--accent)]">{content.hero.missionLabel}</p>
            <h3 className="type-h3 mt-[18px] text-[var(--white)]">
              {content.hero.missionStatement}
            </h3>
          </Reveal>

          <Reveal immediate delay={0.3}>
            <p className="mt-[24px] text-[1.8rem] leading-[1.35] text-[#c7c7c7]">
              {content.hero.missionDetail}
            </p>
          </Reveal>
        </article>

        <div className="relative col-span-6 min-h-[280px] overflow-hidden rounded-[5px] bg-[var(--ink)] lg:col-span-7 lg:min-h-[420px]">
          {!heroImgError && (
            <ResponsivePicture
              src={content.hero.visualImage}
              alt={content.hero.visualAlt}
              width={1600}
              height={900}
              sizes="(min-width: 1024px) 58vw, 100vw"
              priority
              onError={() => setHeroImgError(true)}
              className="absolute inset-0 block h-full w-full"
              imgClassName="h-full w-full object-cover opacity-70"
            />
          )}

          {/* Muted looping generative geometric motion layer */}
          <GenerativeCanvas />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
          />

          <div className="relative z-10 flex h-full min-h-[280px] flex-col justify-end p-[24px] lg:min-h-[420px] lg:p-[32px]">
            <p className="type-small text-[var(--white)]">{content.hero.mediaCaption}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
