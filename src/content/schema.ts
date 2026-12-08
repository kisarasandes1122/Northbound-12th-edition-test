import { z } from 'zod';
import { Locale, SiteContent } from './content';

const NavLinkSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  href: z.string().min(1),
  index: z.string().min(1).optional(),
});

const TicketTierSchema = z.object({
  id: z.enum(['early-bird', 'full-access', 'executive']),
  name: z.string().min(1),
  priceUsd: z.number().positive(),
  billingNote: z.string().min(1),
  summary: z.string().min(1),
  perks: z.array(z.string().min(1)).min(1),
  badgeText: z.string().min(1),
  gradient: z.enum(['pink', 'orange', 'purple']),
});

export const SiteContentSchema: z.ZodType<SiteContent> = z.object({
  meta: z.object({
    siteName: z.string().min(1),
    edition: z.string().min(1),
    editionShort: z.string().min(1),
    fallbackBadge: z.string().min(1),
    city: z.string().min(1),
    venue: z.string().min(1),
    skipToContent: z.string().min(1),
    eventStartIso: z.string().datetime({ offset: true }),
    eventEndIso: z.string().datetime({ offset: true }),
    jsonLdDescription: z.string().min(1),
  }),
  header: z.object({
    primaryNavAria: z.string().min(1),
    sectionNavAria: z.string().min(1),
    verticalLinks: z.array(NavLinkSchema).min(1),
    getPassesLabel: z.string().min(1),
    langToggleLabel: z.string().min(1),
    langToggleAria: z.string().min(1),
    menuOpenAria: z.string().min(1),
    menuCloseAria: z.string().min(1),
    ticketsCloseAria: z.string().min(1),
  }),
  navPanel: z.object({
    heading: z.string().min(1),
    venueNote: z.string().min(1),
    links: z.array(NavLinkSchema).min(1),
    secondaryCta: z.string().min(1),
  }),
  ticketsPanel: z.object({
    heading: z.string().min(1),
    subheading: z.string().min(1),
    currencyCode: z.string().min(1),
    currencySymbol: z.string().min(1),
    selectCta: z.string().min(1),
    selectedCta: z.string().min(1),
    checkoutCta: z.string().min(1),
    checkoutBaseUrl: z.string().url(),
    utmParams: z.object({
      source: z.string().min(1),
      medium: z.string().min(1),
      campaign: z.string().min(1),
    }),
    confirmationTitle: z.string().min(1),
    confirmationNote: z.string().min(1),
    tiers: z.array(TicketTierSchema).length(3),
  }),
  hero: z.object({
    sectionAria: z.string().min(1),
    headlineLines: z.array(z.string().min(1)).length(3),
    editionTag: z.string().min(1),
    dateBlockTitle: z.string().min(1),
    dateBlockLocation: z.string().min(1),
    megaCtaLabel: z.string().min(1),
    missionLabel: z.string().min(1),
    missionStatement: z.string().min(1),
    missionDetail: z.string().min(1),
    mediaCaption: z.string().min(1),
    visualImage: z.string().min(1),
    visualAlt: z.string().min(1),
  }),
  wordsCarousel: z.object({
    sectionAria: z.string().min(1),
    words: z.tuple([z.string().min(1), z.string().min(1), z.string().min(1)]),
  }),
  speakers: z.object({
    tagline: z.string().min(1),
    heading: z.string().min(1),
    intro: z.string().min(1),
    prevAria: z.string().min(1),
    nextAria: z.string().min(1),
    items: z
      .array(
        z.object({
          id: z.string().min(1),
          name: z.string().min(1),
          role: z.string().min(1),
          organization: z.string().min(1),
          topic: z.string().min(1),
          bio: z.string().min(1),
          image: z.string().min(1),
          gradient: z.enum(['pink', 'orange', 'purple']),
        })
      )
      .min(3),
  }),
  videoBanner: z.object({
    sectionAria: z.string().min(1),
    headline: z.string().min(1),
    paragraphs: z.tuple([z.string().min(1), z.string().min(1)]),
    image: z.string().min(1),
    imageAlt: z.string().min(1),
    videoMp4: z.string().min(1),
    videoWebm: z.string().min(1),
    videoPauseLabel: z.string().min(1),
    videoPlayLabel: z.string().min(1),
  }),
  tabbedCarousel: z.object({
    sectionAria: z.string().min(1),
    tablistAria: z.string().min(1),
    prevAria: z.string().min(1),
    nextAria: z.string().min(1),
    tracks: z
      .array(
        z.object({
          id: z.string().min(1),
          tabLabel: z.string().min(1),
          title: z.string().min(1),
          description: z.string().min(1),
          image: z.string().min(1),
          imageAlt: z.string().min(1),
          secondaryImage: z.string().min(1),
          secondaryImageAlt: z.string().min(1),
        })
      )
      .length(4),
  }),
  highlights: z.object({
    heading: z.string().min(1),
    seeAllLabel: z.string().min(1),
    seeAllHref: z.string().min(1),
    prevAria: z.string().min(1),
    nextAria: z.string().min(1),
    carouselRoleDescription: z.string().min(1),
    progressSliderAria: z.string().min(1),
    cards: z
      .array(
        z.object({
          id: z.string().min(1),
          title: z.string().min(1),
          kicker: z.string().min(1),
          description: z.string().min(1),
          image: z.string().min(1),
          imageAlt: z.string().min(1),
          gradient: z.enum(['pink', 'orange', 'purple']),
        })
      )
      .length(4),
  }),
  stats: z.object({
    sectionAria: z.string().min(1),
    rows: z
      .array(
        z.object({
          id: z.string().min(1),
          value: z.number().nonnegative(),
          suffix: z.string(),
          label: z.string().min(1),
          context: z.string().min(1),
        })
      )
      .length(4),
  }),
  featuredContent: z.object({
    sectionAria: z.string().min(1),
    closeAria: z.string().min(1),
    cards: z
      .array(
        z.object({
          id: z.string().min(1),
          kicker: z.string().min(1),
          title: z.string().min(1),
          summary: z.string().min(1),
          ctaLabel: z.string().min(1),
          gradient: z.enum(['orange', 'pink']),
          image: z.string().min(1),
          imageAlt: z.string().min(1),
          highlights: z.array(z.string().min(1)).min(1),
        })
      )
      .length(2),
  }),
  partners: z.object({
    heading: z.string().min(1),
    ctaLabel: z.string().min(1),
    modal: z.object({
      title: z.string().min(1),
      subtitle: z.string().min(1),
      orgLabel: z.string().min(1),
      nameLabel: z.string().min(1),
      emailLabel: z.string().min(1),
      tierLabel: z.string().min(1),
      tiers: z.array(z.string().min(1)).min(1),
      submitLabel: z.string().min(1),
      successTitle: z.string().min(1),
      successNote: z.string().min(1),
      errorNote: z.string().min(1),
      closeAria: z.string().min(1),
    }),
    items: z
      .array(
        z.object({
          id: z.string().min(1),
          name: z.string().min(1),
          wordmark: z.string().min(1),
          tier: z.string().min(1),
          city: z.string().min(1),
          logoVariant: z.enum(['boreal', 'laurentian', 'atelier', 'nordic']),
        })
      )
      .min(4),
  }),
  footerCountdown: z.object({
    targetIso: z.string().datetime({ offset: true }),
    heading: z.string().min(1),
    finishedTitle: z.string().min(1),
    finishedSubtitle: z.string().min(1),
    units: z.object({
      days: z.string().min(1),
      daysLong: z.string().min(1),
      hours: z.string().min(1),
      hoursLong: z.string().min(1),
      minutes: z.string().min(1),
      minutesLong: z.string().min(1),
      seconds: z.string().min(1),
      secondsLong: z.string().min(1),
    }),
  }),
  footer: z.object({
    sectionAria: z.string().min(1),
    newsletterHeading: z.string().min(1),
    newsletterPlaceholder: z.string().min(1),
    newsletterSubmitLabel: z.string().min(1),
    newsletterSubmittingLabel: z.string().min(1),
    newsletterHoneypotLabel: z.string().min(1),
    newsletterSuccess: z.string().min(1),
    newsletterError: z.string().min(1),
    columns: z
      .array(
        z.object({
          title: z.string().min(1),
          links: z.array(NavLinkSchema).min(1),
        })
      )
      .min(1),
    socialHeading: z.string().min(1),
    socialLinks: z.array(NavLinkSchema).min(1),
    languageLabel: z.string().min(1),
    languageToggleText: z.string().min(1),
    megaCtaTitle: z.string().min(1),
    megaCtaLabel: z.string().min(1),
    copyright: z.string().min(1),
    legalLinks: z.array(NavLinkSchema).min(1),
  }),
});

export const BilingualContentSchema: z.ZodType<Record<Locale, SiteContent>> = z.object({
  en: SiteContentSchema,
  fr: SiteContentSchema,
});
