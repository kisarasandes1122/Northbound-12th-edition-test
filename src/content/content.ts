export type Locale = 'en' | 'fr';

export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
  index?: string;
}

export interface TicketTier {
  id: 'early-bird' | 'full-access' | 'executive';
  name: string;
  priceUsd: number;
  billingNote: string;
  summary: string;
  perks: string[];
  badgeText: string;
  gradient: 'pink' | 'orange' | 'purple';
}

export interface SpeakerItem {
  id: string;
  name: string;
  role: string;
  organization: string;
  topic: string;
  bio: string;
  image: string;
  gradient: 'pink' | 'orange' | 'purple';
}

export interface TabbedTrackItem {
  id: string;
  tabLabel: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
}

export interface HighlightCardItem {
  id: string;
  title: string;
  kicker: string;
  description: string;
  image: string;
  imageAlt: string;
  gradient: 'pink' | 'orange' | 'purple';
}

export interface StatRowItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  context: string;
}

export interface FeaturedCardItem {
  id: string;
  kicker: string;
  title: string;
  summary: string;
  ctaLabel: string;
  gradient: 'orange' | 'pink';
  image: string;
  imageAlt: string;
  highlights: string[];
}

export interface PartnerItem {
  id: string;
  name: string;
  wordmark: string;
  tier: string;
  city: string;
  logoVariant: 'boreal' | 'laurentian' | 'atelier' | 'nordic';
}

export interface SiteContent {
  meta: {
    siteName: string;
    edition: string;
    editionShort: string;
    fallbackBadge: string;
    city: string;
    venue: string;
    skipToContent: string;
    eventStartIso: string;
    eventEndIso: string;
    jsonLdDescription: string;
  };
  header: {
    primaryNavAria: string;
    sectionNavAria: string;
    verticalLinks: NavLinkItem[];
    getPassesLabel: string;
    langToggleLabel: string;
    langToggleAria: string;
    menuOpenAria: string;
    menuCloseAria: string;
    ticketsCloseAria: string;
  };
  navPanel: {
    heading: string;
    venueNote: string;
    links: NavLinkItem[];
    secondaryCta: string;
  };
  ticketsPanel: {
    heading: string;
    subheading: string;
    currencyCode: string;
    currencySymbol: string;
    selectCta: string;
    selectedCta: string;
    checkoutCta: string;
    checkoutBaseUrl: string;
    utmParams: {
      source: string;
      medium: string;
      campaign: string;
    };
    confirmationTitle: string;
    confirmationNote: string;
    tiers: TicketTier[];
  };
  hero: {
    sectionAria: string;
    headlineLines: string[];
    editionTag: string;
    dateBlockTitle: string;
    dateBlockLocation: string;
    megaCtaLabel: string;
    missionLabel: string;
    missionStatement: string;
    missionDetail: string;
    mediaCaption: string;
    visualImage: string;
    visualAlt: string;
  };
  wordsCarousel: {
    sectionAria: string;
    words: [string, string, string];
  };
  speakers: {
    tagline: string;
    heading: string;
    intro: string;
    prevAria: string;
    nextAria: string;
    items: SpeakerItem[];
  };
  videoBanner: {
    sectionAria: string;
    headline: string;
    paragraphs: [string, string];
    image: string;
    imageAlt: string;
    videoMp4: string;
    videoWebm: string;
    videoPauseLabel: string;
    videoPlayLabel: string;
  };
  tabbedCarousel: {
    sectionAria: string;
    tablistAria: string;
    prevAria: string;
    nextAria: string;
    tracks: TabbedTrackItem[];
  };
  highlights: {
    heading: string;
    seeAllLabel: string;
    seeAllHref: string;
    prevAria: string;
    nextAria: string;
    carouselRoleDescription: string;
    progressSliderAria: string;
    cards: HighlightCardItem[];
  };
  stats: {
    sectionAria: string;
    rows: StatRowItem[];
  };
  featuredContent: {
    sectionAria: string;
    closeAria: string;
    cards: FeaturedCardItem[];
  };
  partners: {
    heading: string;
    ctaLabel: string;
    modal: {
      title: string;
      subtitle: string;
      orgLabel: string;
      nameLabel: string;
      emailLabel: string;
      tierLabel: string;
      tiers: string[];
      submitLabel: string;
      successTitle: string;
      successNote: string;
      errorNote: string;
      closeAria: string;
    };
    items: PartnerItem[];
  };
  footerCountdown: {
    targetIso: string;
    heading: string;
    finishedTitle: string;
    finishedSubtitle: string;
    units: {
      days: string;
      daysLong: string;
      hours: string;
      hoursLong: string;
      minutes: string;
      minutesLong: string;
      seconds: string;
      secondsLong: string;
    };
  };
  footer: {
    sectionAria: string;
    newsletterHeading: string;
    newsletterPlaceholder: string;
    newsletterSubmitLabel: string;
    newsletterSubmittingLabel: string;
    newsletterHoneypotLabel: string;
    newsletterSuccess: string;
    newsletterError: string;
    columns: {
      title: string;
      links: NavLinkItem[];
    }[];
    socialHeading: string;
    socialLinks: NavLinkItem[];
    languageLabel: string;
    languageToggleText: string;
    megaCtaTitle: string;
    megaCtaLabel: string;
    copyright: string;
    legalLinks: NavLinkItem[];
  };
}

export const SITE_CONTENT: Record<Locale, SiteContent> = {
  en: {
    meta: {
      siteName: 'NORTHBOUND',
      edition: '12th edition',
      editionShort: '12TH',
      fallbackBadge: 'NORTHBOUND 12TH',
      city: 'Montréal, QC',
      venue: 'Place des Arts & Palais des Congrès',
      skipToContent: 'Skip to main content',
      eventStartIso: '2027-10-13T09:00:00-04:00',
      eventEndIso: '2027-10-15T18:00:00-04:00',
      jsonLdDescription:
        'Montreal Technology & Leadership Summit uniting 4,200 builders, CTOs, founders, and capital allocators.',
    },
    header: {
      primaryNavAria: 'Primary navigation',
      sectionNavAria: 'Section shortcuts',
      verticalLinks: [
        { id: 'program', label: 'Program', href: '#tabbed-carousel' },
        { id: 'speakers', label: 'Speakers', href: '#speakers' },
        { id: 'partners', label: 'Partners', href: '#partners' },
      ],
      getPassesLabel: 'Get Passes',
      langToggleLabel: 'FR',
      langToggleAria: 'Switch language to French',
      menuOpenAria: 'Open navigation menu',
      menuCloseAria: 'Close navigation menu',
      ticketsCloseAria: 'Close pass selection drawer',
    },
    navPanel: {
      heading: 'Summit Directory',
      venueNote: 'October 13–15, 2027 · Place des Arts, Montréal',
      links: [
        { id: 'overview', index: '01.', label: 'Summit Overview', href: '#hero' },
        { id: 'ethos', index: '02.', label: 'Three Pillars', href: '#words-carousel' },
        { id: 'speakers', index: '03.', label: 'Previous Speakers', href: '#speakers' },
        { id: 'formats', index: '04.', label: 'Summit Formats', href: '#tabbed-carousel' },
        { id: 'highlights', index: '05.', label: 'Highlights', href: '#highlights' },
        { id: 'partners', index: '06.', label: 'Partners & Briefs', href: '#partners' },
      ],
      secondaryCta: 'Reserve Passes',
    },
    ticketsPanel: {
      heading: 'Summit Passes',
      subheading: 'All passes are priced in USD and include full bilingual translation.',
      currencyCode: 'USD',
      currencySymbol: '$',
      selectCta: 'Select Pass',
      selectedCta: 'Pass Selected',
      checkoutCta: 'Continue to Checkout',
      checkoutBaseUrl: 'https://tickets.northbound-summit.com/2027',
      utmParams: {
        source: 'northbound_web',
        medium: 'pass_drawer',
        campaign: 'montreal_12th_edition',
      },
      confirmationTitle: 'Pass held in your itinerary',
      confirmationNote:
        'Group allocations and invoice billing are handled at checkout. Select another tier above to compare access.',
      tiers: [
        {
          id: 'early-bird',
          name: 'Early Bird',
          priceUsd: 490,
          billingNote: 'Limited allocation through June 30',
          summary: 'Full 3-day mainstage and breakout access for builders and product leads.',
          perks: [
            'All 3 days of mainstage keynotes',
            'Technical architecture workshops',
            'Montréal opening night reception',
          ],
          badgeText: 'Tier 01 · Standard Builder Access',
          gradient: 'pink',
        },
        {
          id: 'full-access',
          name: 'Full Access',
          priceUsd: 890,
          billingNote: 'Standard conference rate',
          summary: 'Complete summit curriculum, roundtable salons, and speaker Q&A lounges.',
          perks: [
            'Priority mainstage & track seating',
            'Curated peer roundtables & labs',
            'On-demand session archive',
          ],
          badgeText: 'Tier 02 · Complete Summit',
          gradient: 'orange',
        },
        {
          id: 'executive',
          name: 'Executive Pass',
          priceUsd: 1490,
          billingNote: 'Founder, VP & institutional tier',
          summary: 'Private executive briefings, investor dinners, and dedicated concierge.',
          perks: [
            'Closed-door leadership briefings',
            'Old Montréal executive dinner',
            'Direct 1:1 speaker & LP matching',
          ],
          badgeText: 'Tier 03 · Executive Summit',
          gradient: 'purple',
        },
      ],
    },
    hero: {
      sectionAria: 'NORTHBOUND 12th edition hero',
      headlineLines: ['NORTH', 'BOUND', '12TH'],
      editionTag: '12th edition · Montréal Tech & Leadership Summit',
      dateBlockTitle: 'OCT 13–15',
      dateBlockLocation: 'Montréal · Palais des Congrès & Place des Arts · 2027',
      megaCtaLabel: 'GET PASSES',
      missionLabel: 'Summit Mandate',
      missionStatement:
        'Three days where engineering discipline meets executive clarity across North America.',
      missionDetail:
        'Four thousand founders, CTOs, and capital allocators gathering in downtown Montréal to examine durable software, applied AI infrastructure, and industrial leadership.',
      mediaCaption: 'Main Auditorium · Place des Arts, Montréal',
      visualImage: '/src/assets/images/hero_summit_stage_1796747485967.jpg',
      visualAlt:
        'Monumental concrete conference auditorium in Montréal with sunlight beams across the main stage',
    },
    wordsCarousel: {
      sectionAria: 'Summit pillars',
      words: ['Share.', 'Connect.', 'Learn.'],
    },
    speakers: {
      tagline: 'OPERATORS SHAPING THE NEXT DECADE OF SYSTEMS',
      heading: 'Previous edition - Speakers',
      intro:
        'Leaders from our 11th Montréal edition whose architectural keynotes and candid operating post-mortems shaped the year.',
      prevAria: 'Previous speaker',
      nextAria: 'Next speaker',
      items: [
        {
          id: 'spk-1',
          name: 'Claire Bouchard',
          role: 'Chief Systems Architect · St-Laurent Compute',
          organization: 'St-Laurent Compute',
          topic: 'Deterministic Infrastructure at Continental Scale',
          bio: 'Leads distributed runtime infrastructure powering low-latency financial and industrial workloads across eastern North America.',
          image: '/src/assets/images/speaker_portrait_claire_1796747769617.jpg',
          gradient: 'orange',
        },
        {
          id: 'spk-2',
          name: 'Marc-Antoine Tremblay',
          role: 'Managing Partner · Boreal Capital',
          organization: 'Boreal Capital',
          topic: 'Capital Discipline in Deep Tech Cycles',
          bio: 'Backer of 34 foundational software and robotics companies emerging from Montréal and Toronto research labs.',
          image: '/src/assets/images/summit_keynote_portrait_1796747485198.jpg',
          gradient: 'pink',
        },
        {
          id: 'spk-3',
          name: 'Nadia El-Khoury',
          role: 'VP of Applied Engineering · Atelier Nord',
          organization: 'Atelier Nord',
          topic: 'High-Trust Interfaces for Autonomous Systems',
          bio: 'Directs multidisciplinary teams bridging verification tooling, human factors, and production software delivery.',
          image: '/src/assets/images/speaker_portrait_nadia_1796747771595.jpg',
          gradient: 'purple',
        },
      ],
    },
    videoBanner: {
      sectionAria: 'Twelve editions in Montréal',
      headline: 'TWELVE EDITIONS IN MONTRÉAL',
      paragraphs: [
        'Each October, Place des Arts and Palais des Congrès transform into a working forum for engineering rigor and executive strategy.',
        'From unscripted mainstage debates to closed-door technical salons, every session is built for operators shipping enduring platforms.',
      ],
      image: '/src/assets/images/montreal_forum_atrium_1796747485933.jpg',
      imageAlt: 'Downtown Montréal glass and steel convention atrium illuminated at dusk',
      videoMp4: '/media/summit-atrium.mp4',
      videoWebm: '/media/summit-atrium.webm',
      videoPauseLabel: 'Pause background motion',
      videoPlayLabel: 'Play background motion',
    },
    tabbedCarousel: {
      sectionAria: 'Summit formats',
      tablistAria: 'Format tabs',
      prevAria: 'Previous format',
      nextAria: 'Next format',
      tracks: [
        {
          id: 'track-talks',
          tabLabel: 'Talks',
          title: 'TALKS',
          description:
            'Unscripted mainstage keynotes and candid founder interviews inside Place des Arts, pairing systems architects with capital decision-makers.',
          image: '/src/assets/images/summit_talks_stage_1796747989363.jpg',
          imageAlt: 'Two technology founders conversing under a crisp stage spotlight in Montréal',
          secondaryImage: '/src/assets/images/hero_summit_stage_1796747485967.jpg',
          secondaryImageAlt: 'Monumental concrete auditorium filled with conference attendees',
        },
        {
          id: 'track-labs',
          tabLabel: 'Labs',
          title: 'LABS',
          description:
            'Small-group architecture teardowns and engineering roundtables in Old Montréal lofts focused on sovereign compute and resilient teams.',
          image: '/src/assets/images/summit_labs_workshop_1796747990192.jpg',
          imageAlt:
            'Software architects gathered around system diagrams in a Montréal industrial studio',
          secondaryImage: '/src/assets/images/montreal_forum_atrium_1796747485933.jpg',
          secondaryImageAlt: 'Glass and steel Montréal convention atrium at dusk',
        },
        {
          id: 'track-performances',
          tabLabel: 'Performances',
          title: 'PERFORMANCES',
          description:
            'Live spatial sound and architectural light commissions from Montréal audiovisual studios bridging hardware synthesis and generative craft.',
          image: '/src/assets/images/summit_performance_light_1796747995594.jpg',
          imageAlt: 'Live audiovisual light projection inside a dark concrete gallery in Montréal',
          secondaryImage: '/src/assets/images/speaker_portrait_nadia_1796747771595.jpg',
          secondaryImageAlt: 'Engineering leader in a contemporary steel and concrete gallery',
        },
        {
          id: 'track-play',
          tabLabel: 'Open-ended play',
          title: 'OPEN-ENDED PLAY',
          description:
            'Tactile prototype showcases and unscheduled afternoon salons where founders test kinetic hardware, motion interfaces, and emerging tools.',
          image: '/src/assets/images/summit_open_play_1796747990909.jpg',
          imageAlt:
            'Technologists exploring modular kinetic prototypes in a sunlit Montréal pavilion',
          secondaryImage: '/src/assets/images/speaker_portrait_claire_1796747769617.jpg',
          secondaryImageAlt: 'Systems architect in a glass and concrete studio',
        },
      ],
    },
    highlights: {
      heading: 'Highlights',
      seeAllLabel: '(See all)',
      seeAllHref: '#stats',
      prevAria: 'Previous highlight',
      nextAria: 'Next highlight',
      carouselRoleDescription: 'carousel',
      progressSliderAria: 'Highlights carousel progress',
      cards: [
        {
          id: 'hl-1',
          kicker: 'Mainstage · Place des Arts',
          title: 'Unscripted Founder Dialogues',
          description:
            'Forty-minute technical interviews dissecting production failures, governance, and durable margins without PR decks.',
          image: '/src/assets/images/summit_talks_stage_1796747989363.jpg',
          imageAlt: 'Founders speaking on stage under directional spotlight',
          gradient: 'orange',
        },
        {
          id: 'hl-2',
          kicker: 'Labs · Quartier International',
          title: 'Applied Systems Workshops',
          description:
            'Hands-on architecture critiques led by principal engineers covering distributed state and inference reliability.',
          image: '/src/assets/images/summit_labs_workshop_1796747990192.jpg',
          imageAlt: 'Engineers reviewing system diagrams around a studio table',
          gradient: 'pink',
        },
        {
          id: 'hl-3',
          kicker: 'Nocturnes · Old Port',
          title: 'Spatial Audio & Light Works',
          description:
            'Evening audiovisual commissions curated with Montréal digital arts collectives inside raw concrete vaults.',
          image: '/src/assets/images/summit_performance_light_1796747995594.jpg',
          imageAlt: 'Warm coral and cobalt vertical light beams in a concrete hall',
          gradient: 'purple',
        },
        {
          id: 'hl-4',
          kicker: 'Pavilion · Parc Jean-Drapeau',
          title: 'Prototype & Play Floor',
          description:
            'Interactive hardware benches and tactile software demos open throughout all three summit afternoons.',
          image: '/src/assets/images/summit_open_play_1796747990909.jpg',
          imageAlt: 'Attendees testing kinetic prototypes in a sunlit glass pavilion',
          gradient: 'orange',
        },
      ],
    },
    stats: {
      sectionAria: 'Conference statistics',
      rows: [
        {
          id: 'st-1',
          value: 4200,
          suffix: '+',
          label: 'Builders',
          context:
            'Senior founders, engineering VPs, and technical directors converging across Montréal.',
        },
        {
          id: 'st-2',
          value: 14500,
          suffix: '+',
          label: 'Connections',
          context:
            'Curated roundtable introductions, technical office hours, and partner briefings.',
        },
        {
          id: 'st-3',
          value: 120,
          suffix: '+',
          label: 'Sessions',
          context:
            'Mainstage dialogues, architecture labs, and evening spatial performances over three days.',
        },
        {
          id: 'st-4',
          value: 38,
          suffix: '+',
          label: 'Countries',
          context:
            'Bilingual North American leadership paired with delegations from Europe and Asia-Pacific.',
        },
      ],
    },
    featuredContent: {
      sectionAria: 'Featured publications',
      closeAria: 'Close brief reader',
      cards: [
        {
          id: 'fc-1',
          kicker: 'Annual Benchmark Report',
          title: 'The Montréal Engineering Benchmark',
          summary:
            'Compensation bands, deployment cadence, and platform team ratios across 240 technology organizations.',
          ctaLabel: 'Learn more',
          gradient: 'orange',
          image: '/src/assets/images/featured_benchmark_report_1796748263368.jpg',
          imageAlt:
            'Minimalist hardcover engineering reports and architectural scale on light concrete',
          highlights: [
            '68-page quantitative study covering 240 Montréal, Toronto, and Boston engineering teams.',
            'Infrastructure spend per active engineer and sovereign compute adoption metrics.',
            'Full dataset included with every Full Access and Executive summit pass.',
          ],
        },
        {
          id: 'fc-2',
          kicker: '11th Edition Archive',
          title: 'Mainstage Transcripts & Blueprints',
          summary:
            'Complete verbatim keynotes, architectural system diagrams, and unedited Q&A recordings from last autumn.',
          ctaLabel: 'Learn more',
          gradient: 'pink',
          image: '/src/assets/images/featured_keynote_archive_1796748260957.jpg',
          imageAlt:
            'Concrete auditorium seating looking toward a single illuminated keynote lectern',
          highlights: [
            '94 recorded sessions spanning core systems, hardware, and industrial AI.',
            'Downloadable architecture post-mortems reviewed live during Summit Labs.',
            'Open access for returning alumni and institutional research partners.',
          ],
        },
      ],
    },
    partners: {
      heading: 'Trusted Partners',
      ctaLabel: 'Become a partner',
      modal: {
        title: 'Partner with NORTHBOUND 12th',
        subtitle: 'Host a technical lab, curate an executive salon, or anchor a Montréal pavilion.',
        orgLabel: 'Organization',
        nameLabel: 'Contact Name',
        emailLabel: 'Work Email',
        tierLabel: 'Partnership Scope',
        tiers: ['Founding Pavilion', 'Technical Lab Host', 'Executive Dinner Sponsor'],
        submitLabel: 'Submit Inquiry',
        successTitle: 'Partnership inquiry received',
        successNote:
          'Our Montréal partnerships director will reply within one business day with the 12th edition prospectus.',
        errorNote: 'Please complete your organization, name, and a valid email address.',
        closeAria: 'Close partner inquiry modal',
      },
      items: [
        {
          id: 'p-1',
          name: 'Boreal Compute',
          wordmark: 'BOREAL',
          tier: 'Founding Partner',
          city: 'Montréal',
          logoVariant: 'boreal',
        },
        {
          id: 'p-2',
          name: 'Laurentian Venture',
          wordmark: 'LAURENTIAN',
          tier: 'Capital Partner',
          city: 'Montréal',
          logoVariant: 'laurentian',
        },
        {
          id: 'p-3',
          name: 'Atelier Système',
          wordmark: 'ATELIER S.',
          tier: 'Design Partner',
          city: 'Québec',
          logoVariant: 'atelier',
        },
        {
          id: 'p-4',
          name: 'Nordic Grid Labs',
          wordmark: 'NORDIC GRID',
          tier: 'Infrastructure Partner',
          city: 'Toronto',
          logoVariant: 'nordic',
        },
      ],
    },
    footerCountdown: {
      targetIso: '2027-10-13T09:00:00-04:00',
      heading: 'NORTHBOUND 12TH EDITION BEGINS IN',
      finishedTitle: 'Event finished',
      finishedSubtitle: 'SEE YOU NEXT YEAR',
      units: {
        days: 'Days',
        daysLong: 'Days remaining before Place des Arts opens',
        hours: 'Hours',
        hoursLong: 'Hours until keynote registration begins',
        minutes: 'Minutes',
        minutesLong: 'Minutes ahead of opening remarks',
        seconds: 'Seconds',
        secondsLong: 'Seconds counting down in Montréal',
      },
    },
    footer: {
      sectionAria: 'Footer',
      newsletterHeading: 'Summit Dispatch',
      newsletterPlaceholder: 'Enter your work email',
      newsletterSubmitLabel: 'Subscribe',
      newsletterSubmittingLabel: 'Subscribing…',
      newsletterHoneypotLabel: 'Leave this field blank',
      newsletterSuccess: 'Subscribed. You will receive program and speaker dispatches.',
      newsletterError: 'Please enter a valid work email address.',
      columns: [
        {
          title: 'Program',
          links: [
            { id: 'f-overview', label: 'Overview', href: '#hero' },
            { id: 'f-speakers', label: 'Speakers', href: '#speakers' },
            { id: 'f-formats', label: 'Formats', href: '#tabbed-carousel' },
            { id: 'f-highlights', label: 'Highlights', href: '#highlights' },
          ],
        },
        {
          title: 'Summit',
          links: [
            { id: 'f-stats', label: 'Scale & Stats', href: '#stats' },
            { id: 'f-featured', label: 'Publications', href: '#featured-content' },
            { id: 'f-partners', label: 'Partners', href: '#partners' },
            { id: 'f-countdown', label: 'Schedule Date', href: '#footer-countdown' },
          ],
        },
      ],
      socialHeading: 'Connect',
      socialLinks: [
        { id: 's-li', label: 'LinkedIn', href: '#footer' },
        { id: 's-x', label: 'X / Twitter', href: '#footer' },
        { id: 's-yt', label: 'YouTube', href: '#footer' },
        { id: 's-ig', label: 'Instagram', href: '#footer' },
      ],
      languageLabel: 'Language',
      languageToggleText: 'English / Français',
      megaCtaTitle: 'Secure your seat at the table.',
      megaCtaLabel: 'Get Passes',
      copyright: '© 2027 NORTHBOUND Summit · Montréal, Québec',
      legalLinks: [
        { id: 'privacy', label: 'Privacy Policy', href: '#hero' },
        { id: 'terms', label: 'Code of Conduct', href: '#hero' },
      ],
    },
  },
  fr: {
    meta: {
      siteName: 'NORTHBOUND',
      edition: '12e édition',
      editionShort: '12E',
      fallbackBadge: 'NORTHBOUND 12E',
      city: 'Montréal, QC',
      venue: 'Place des Arts & Palais des Congrès',
      skipToContent: 'Passer au contenu principal',
      eventStartIso: '2027-10-13T09:00:00-04:00',
      eventEndIso: '2027-10-15T18:00:00-04:00',
      jsonLdDescription:
        'Sommet technologique et leadership de Montréal réunissant 4 200 bâtisseurs, dirigeants techniques et fondateurs.',
    },
    header: {
      primaryNavAria: 'Navigation principale',
      sectionNavAria: 'Raccourcis de sections',
      verticalLinks: [
        { id: 'program', label: 'Programme', href: '#tabbed-carousel' },
        { id: 'speakers', label: 'Conférenciers', href: '#speakers' },
        { id: 'partners', label: 'Partenaires', href: '#partners' },
      ],
      getPassesLabel: 'Billets',
      langToggleLabel: 'EN',
      langToggleAria: 'Passer le site en anglais',
      menuOpenAria: 'Ouvrir le menu de navigation',
      menuCloseAria: 'Fermer le menu de navigation',
      ticketsCloseAria: 'Fermer le panneau des billets',
    },
    navPanel: {
      heading: 'Répertoire du Sommet',
      venueNote: '13–15 octobre 2027 · Place des Arts, Montréal',
      links: [
        { id: 'overview', index: '01.', label: 'Aperçu du sommet', href: '#hero' },
        { id: 'ethos', index: '02.', label: 'Trois piliers', href: '#words-carousel' },
        { id: 'speakers', index: '03.', label: 'Conférenciers précédents', href: '#speakers' },
        { id: 'formats', index: '04.', label: 'Formats du sommet', href: '#tabbed-carousel' },
        { id: 'highlights', index: '05.', label: 'Temps forts', href: '#highlights' },
        { id: 'partners', index: '06.', label: 'Partenaires & dossiers', href: '#partners' },
      ],
      secondaryCta: 'Réserver un billet',
    },
    ticketsPanel: {
      heading: 'Laissez-passer',
      subheading: 'Tarifs affichés en USD avec traduction simultanée EN/FR incluse.',
      currencyCode: 'USD',
      currencySymbol: '$',
      selectCta: 'Choisir ce billet',
      selectedCta: 'Billet sélectionné',
      checkoutCta: 'Poursuivre vers la billetterie',
      checkoutBaseUrl: 'https://tickets.northbound-summit.com/2027',
      utmParams: {
        source: 'northbound_web',
        medium: 'pass_drawer',
        campaign: 'montreal_12th_edition',
      },
      confirmationTitle: 'Laissez-passer retenu dans votre sélection',
      confirmationNote:
        'La facturation d’équipe et les bons de commande sont gérés à l’étape suivante. Choisissez un autre palier pour comparer.',
      tiers: [
        {
          id: 'early-bird',
          name: 'Early Bird',
          priceUsd: 490,
          billingNote: 'Allocation limitée jusqu’au 30 juin',
          summary: 'Accès complet de 3 jours aux scènes principales et ateliers techniques.',
          perks: [
            '3 jours de conférences principales',
            'Ateliers d’architecture logicielle',
            'Soirée d’ouverture à Montréal',
          ],
          badgeText: 'Palier 01 · Accès Bâtisseur',
          gradient: 'pink',
        },
        {
          id: 'full-access',
          name: 'Full Access',
          priceUsd: 890,
          billingNote: 'Tarif régulier du sommet',
          summary: 'Programme complet, tables rondes sectorielles et salons d’échange.',
          perks: [
            'Places prioritaires dans toutes les salles',
            'Tables rondes et laboratoires dirigés',
            'Archives vidéo sur demande',
          ],
          badgeText: 'Palier 02 · Sommet Complet',
          gradient: 'orange',
        },
        {
          id: 'executive',
          name: 'Executive Pass',
          priceUsd: 1490,
          billingNote: 'Fondateurs, VP et investisseurs',
          summary: 'Séances exécutives privées, dîners stratégiques et conciergerie dédiée.',
          perks: [
            'Briefings de direction à huis clos',
            'Dîner exécutif dans le Vieux-Montréal',
            'Rencontres 1:1 avec conférenciers et LP',
          ],
          badgeText: 'Palier 03 · Sommet Exécutif',
          gradient: 'purple',
        },
      ],
    },
    hero: {
      sectionAria: 'Présentation NORTHBOUND 12e édition',
      headlineLines: ['NORTH', 'BOUND', '12E ÉD.'],
      editionTag: '12e édition · Sommet Tech & Leadership de Montréal',
      dateBlockTitle: '13–15 OCT',
      dateBlockLocation: 'Montréal · Palais des Congrès & Place des Arts · 2027',
      megaCtaLabel: 'OBTENIR DES BILLETS',
      missionLabel: 'Mandat du Sommet',
      missionStatement:
        'Trois jours où la rigueur d’ingénierie rencontre la clarté stratégique en Amérique du Nord.',
      missionDetail:
        'Quatre mille fondateurs, directeurs techniques et investisseurs réunis au cœur de Montréal pour bâtir des infrastructures logicielles durables.',
      mediaCaption: 'Grande salle · Place des Arts, Montréal',
      visualImage: '/src/assets/images/hero_summit_stage_1796747485967.jpg',
      visualAlt:
        'Auditorium monumental en béton à Montréal baigné de lumière naturelle sur la scène',
    },
    wordsCarousel: {
      sectionAria: 'Piliers du sommet',
      words: ['Partager.', 'Connecter.', 'Apprendre.'],
    },
    speakers: {
      tagline: 'LES BÂTISSEURS QUI FAÇONNENT LA PROCHAINE DÉCENNIE',
      heading: 'Édition précédente — Conférenciers',
      intro:
        'Des dirigeants de notre 11e édition montréalaise dont les conférences d’architecture et retours d’expérience ont marqué l’année.',
      prevAria: 'Conférencier précédent',
      nextAria: 'Conférencier suivant',
      items: [
        {
          id: 'spk-1',
          name: 'Claire Bouchard',
          role: 'Architecte en chef · St-Laurent Compute',
          organization: 'St-Laurent Compute',
          topic: 'Infrastructures déterministes à grande échelle',
          bio: 'Dirige les architectures distribuées soutenant les systèmes industriels et financiers critiques dans l’est de l’Amérique du Nord.',
          image: '/src/assets/images/speaker_portrait_claire_1796747769617.jpg',
          gradient: 'orange',
        },
        {
          id: 'spk-2',
          name: 'Marc-Antoine Tremblay',
          role: 'Associé directeur · Boreal Capital',
          organization: 'Boreal Capital',
          topic: 'Discipline financière en technologies de pointe',
          bio: 'Soutient 34 entreprises de logiciels fondamentaux et de robotique issues des laboratoires montréalais et torontois.',
          image: '/src/assets/images/summit_keynote_portrait_1796747485198.jpg',
          gradient: 'pink',
        },
        {
          id: 'spk-3',
          name: 'Nadia El-Khoury',
          role: 'VP Ingénierie appliquée · Atelier Nord',
          organization: 'Atelier Nord',
          topic: 'Interfaces haute confiance pour systèmes autonomes',
          bio: 'Pilote des équipes multidisciplinaires reliant vérification formelle, ergonomie et livraison logicielle.',
          image: '/src/assets/images/speaker_portrait_nadia_1796747771595.jpg',
          gradient: 'purple',
        },
      ],
    },
    videoBanner: {
      sectionAria: 'Douze éditions à Montréal',
      headline: 'DOUZE ÉDITIONS À MONTRÉAL',
      paragraphs: [
        'Chaque mois d’octobre, la Place des Arts et le Palais des Congrès deviennent un forum de rigueur technique et de stratégie.',
        'Des débats sans filtre sur la grande scène aux salons techniques à huis clos, chaque rencontre s’adresse aux bâtisseurs.',
      ],
      image: '/src/assets/images/montreal_forum_atrium_1796747485933.jpg',
      imageAlt: 'Atrium de verre et d’acier au centre-ville de Montréal illuminé au crépuscule',
      videoMp4: '/media/summit-atrium.mp4',
      videoWebm: '/media/summit-atrium.webm',
      videoPauseLabel: 'Mettre l’animation en pause',
      videoPlayLabel: 'Reprendre l’animation',
    },
    tabbedCarousel: {
      sectionAria: 'Formats du sommet',
      tablistAria: 'Onglets des formats',
      prevAria: 'Format précédent',
      nextAria: 'Format suivant',
      tracks: [
        {
          id: 'track-talks',
          tabLabel: 'Talks',
          title: 'TALKS',
          description:
            'Entretiens sans filtre et conférences sur la grande scène de la Place des Arts réunissant architectes logiciels et décideurs.',
          image: '/src/assets/images/summit_talks_stage_1796747989363.jpg',
          imageAlt: 'Deux fondateurs technologiques en dialogue sur une scène à Montréal',
          secondaryImage: '/src/assets/images/hero_summit_stage_1796747485967.jpg',
          secondaryImageAlt: 'Auditorium en béton rempli de participants',
        },
        {
          id: 'track-labs',
          tabLabel: 'Labs',
          title: 'LABS',
          description:
            'Revues d’architecture en petits groupes et ateliers techniques dans les lofts du Vieux-Montréal sur le calcul souverain.',
          image: '/src/assets/images/summit_labs_workshop_1796747990192.jpg',
          imageAlt: 'Ingénieurs réunis autour de schémas de systèmes dans un studio montréalais',
          secondaryImage: '/src/assets/images/montreal_forum_atrium_1796747485933.jpg',
          secondaryImageAlt: 'Atrium de verre et d’acier au centre-ville de Montréal',
        },
        {
          id: 'track-performances',
          tabLabel: 'Performances',
          title: 'PERFORMANCES',
          description:
            'Commandes audiovisuelles et installations lumineuses en direct signées par des collectifs numériques de Montréal.',
          image: '/src/assets/images/summit_performance_light_1796747995594.jpg',
          imageAlt: 'Performance audiovisuelle et projections lumineuses dans une salle en béton',
          secondaryImage: '/src/assets/images/speaker_portrait_nadia_1796747771595.jpg',
          secondaryImageAlt: 'Dirigeante technologique dans une galerie contemporaine',
        },
        {
          id: 'track-play',
          tabLabel: 'Open-ended play',
          title: 'OPEN-ENDED PLAY',
          description:
            'Démonstrations tactiles de prototypes matériels et salons ouverts l’après-midi pour expérimenter interfaces et outils.',
          image: '/src/assets/images/summit_open_play_1796747990909.jpg',
          imageAlt:
            'Participants testant des prototypes cinétiques dans un pavillon vitré à Montréal',
          secondaryImage: '/src/assets/images/speaker_portrait_claire_1796747769617.jpg',
          secondaryImageAlt: 'Architecte système dans un studio de verre et de béton',
        },
      ],
    },
    highlights: {
      heading: 'Highlights',
      seeAllLabel: '(See all)',
      seeAllHref: '#stats',
      prevAria: 'Temps fort précédent',
      nextAria: 'Temps fort suivant',
      carouselRoleDescription: 'carrousel',
      progressSliderAria: 'Progression du carrousel des temps forts',
      cards: [
        {
          id: 'hl-1',
          kicker: 'Grande scène · Place des Arts',
          title: 'Entretiens sans filtre',
          description:
            'Quarante minutes d’échanges techniques directs analysant pannes critiques, gouvernance et rentabilité réelle.',
          image: '/src/assets/images/summit_talks_stage_1796747989363.jpg',
          imageAlt: 'Fondateurs en discussion sous un projecteur sur scène',
          gradient: 'orange',
        },
        {
          id: 'hl-2',
          kicker: 'Labs · Quartier international',
          title: 'Ateliers systèmes appliqués',
          description:
            'Critiques d’architecture pratiques menées par des ingénieurs principaux sur les systèmes distribués.',
          image: '/src/assets/images/summit_labs_workshop_1796747990192.jpg',
          imageAlt: 'Ingénieurs étudiant des schémas techniques autour d’une table',
          gradient: 'pink',
        },
        {
          id: 'hl-3',
          kicker: 'Nocturnes · Vieux-Port',
          title: 'Œuvres sonores & lumineuses',
          description:
            'Créations audiovisuelles présentées en soirée avec des collectifs numériques montréalais en voûtes de béton.',
          image: '/src/assets/images/summit_performance_light_1796747995594.jpg',
          imageAlt: 'Faisceaux corail et cobalt projetés dans une salle brute',
          gradient: 'purple',
        },
        {
          id: 'hl-4',
          kicker: 'Pavillon · Parc Jean-Drapeau',
          title: 'Espace prototypes & jeu',
          description:
            'Bancs d’essai matériels et interfaces expérimentales accessibles tout au long des trois après-midis.',
          image: '/src/assets/images/summit_open_play_1796747990909.jpg',
          imageAlt: 'Participants manipulant des modules mécaniques au soleil',
          gradient: 'orange',
        },
      ],
    },
    stats: {
      sectionAria: 'Statistiques du sommet',
      rows: [
        {
          id: 'st-1',
          value: 4200,
          suffix: '+',
          label: 'Bâtisseurs',
          context: 'Fondateurs, VP ingénierie et directeurs techniques réunis à Montréal.',
        },
        {
          id: 'st-2',
          value: 14500,
          suffix: '+',
          label: 'Rencontres',
          context: 'Tables rondes ciblées, heures de mentorat technique et séances partenaires.',
        },
        {
          id: 'st-3',
          value: 120,
          suffix: '+',
          label: 'Séances',
          context:
            'Entretiens sur grande scène, laboratoires d’architecture et performances en soirée.',
        },
        {
          id: 'st-4',
          value: 38,
          suffix: '+',
          label: 'Pays',
          context:
            'Leadership nord-américain bilingue accompagné de délégations d’Europe et d’Asie.',
        },
      ],
    },
    featuredContent: {
      sectionAria: 'Publications en vedette',
      closeAria: 'Fermer la lecture du dossier',
      cards: [
        {
          id: 'fc-1',
          kicker: 'Rapport annuel',
          title: 'Indice d’ingénierie de Montréal',
          summary:
            'Grilles salariales, vélocité de déploiement et ratios d’équipes plateforme sur 240 entreprises technologiques.',
          ctaLabel: 'En savoir plus',
          gradient: 'orange',
          image: '/src/assets/images/featured_benchmark_report_1796748263368.jpg',
          imageAlt: 'Rapports techniques reliés en noir mat et instruments sur béton clair',
          highlights: [
            'Étude quantitative de 68 pages couvrant 240 équipes à Montréal, Toronto et Boston.',
            'Dépenses d’infrastructure par ingénieur et adoption du calcul souverain.',
            'Jeu de données complet inclus avec les billets Full Access et Executive.',
          ],
        },
        {
          id: 'fc-2',
          kicker: 'Archives 11e édition',
          title: 'Transcriptions & schémas techniques',
          summary:
            'Intégralité des conférences, diagrammes d’architecture et échanges sans montage de l’automne dernier.',
          ctaLabel: 'En savoir plus',
          gradient: 'pink',
          image: '/src/assets/images/featured_keynote_archive_1796748260957.jpg',
          imageAlt: 'Gradins en béton d’un auditorium face à une scène éclairée',
          highlights: [
            '94 séances enregistrées couvrant systèmes critiques, matériel et IA appliquée.',
            'Analyses post-mortem téléchargeables étudiées durant les ateliers Labs.',
            'Accès libre pour les anciens participants et partenaires académiques.',
          ],
        },
      ],
    },
    partners: {
      heading: 'Partenaires de confiance',
      ctaLabel: 'Devenir partenaire',
      modal: {
        title: 'Devenir partenaire · NORTHBOUND 12e',
        subtitle:
          'Animez un laboratoire technique, organisez un salon exécutif ou commanditez un pavillon à Montréal.',
        orgLabel: 'Organisation',
        nameLabel: 'Nom du responsable',
        emailLabel: 'Courriel professionnel',
        tierLabel: 'Volet de partenariat',
        tiers: ['Pavillon fondateur', 'Hôte laboratoire', 'Dîner exécutif'],
        submitLabel: 'Envoyer la demande',
        successTitle: 'Demande de partenariat enregistrée',
        successNote:
          'Notre direction des partenariats à Montréal vous transmettra le dossier complet sous un jour ouvrable.',
        errorNote: 'Veuillez indiquer votre organisation, votre nom et un courriel valide.',
        closeAria: 'Fermer le formulaire partenaire',
      },
      items: [
        {
          id: 'p-1',
          name: 'Boreal Compute',
          wordmark: 'BOREAL',
          tier: 'Partenaire fondateur',
          city: 'Montréal',
          logoVariant: 'boreal',
        },
        {
          id: 'p-2',
          name: 'Laurentian Venture',
          wordmark: 'LAURENTIAN',
          tier: 'Partenaire capital',
          city: 'Montréal',
          logoVariant: 'laurentian',
        },
        {
          id: 'p-3',
          name: 'Atelier Système',
          wordmark: 'ATELIER S.',
          tier: 'Partenaire design',
          city: 'Québec',
          logoVariant: 'atelier',
        },
        {
          id: 'p-4',
          name: 'Nordic Grid Labs',
          wordmark: 'NORDIC GRID',
          tier: 'Partenaire infrastructure',
          city: 'Toronto',
          logoVariant: 'nordic',
        },
      ],
    },
    footerCountdown: {
      targetIso: '2027-10-13T09:00:00-04:00',
      heading: 'OUVERTURE DE LA 12E ÉDITION DANS',
      finishedTitle: 'Événement terminé',
      finishedSubtitle: 'À L’ANNÉE PROCHAINE',
      units: {
        days: 'Jours',
        daysLong: 'Jours avant l’ouverture des portes à Place des Arts',
        hours: 'Heures',
        hoursLong: 'Heures avant l’accueil des conférenciers',
        minutes: 'Minutes',
        minutesLong: 'Minutes avant la séance d’ouverture',
        seconds: 'Secondes',
        secondsLong: 'Secondes en décompte depuis Montréal',
      },
    },
    footer: {
      sectionAria: 'Pied de page',
      newsletterHeading: 'Infolettre du sommet',
      newsletterPlaceholder: 'Votre courriel professionnel',
      newsletterSubmitLabel: 'S’abonner',
      newsletterSubmittingLabel: 'Inscription…',
      newsletterHoneypotLabel: 'Laisser ce champ vide',
      newsletterSuccess: 'Inscription confirmée. Vous recevrez les annonces du programme.',
      newsletterError: 'Veuillez saisir une adresse courriel valide.',
      columns: [
        {
          title: 'Programme',
          links: [
            { id: 'f-overview', label: 'Aperçu', href: '#hero' },
            { id: 'f-speakers', label: 'Conférenciers', href: '#speakers' },
            { id: 'f-formats', label: 'Formats', href: '#tabbed-carousel' },
            { id: 'f-highlights', label: 'Temps forts', href: '#highlights' },
          ],
        },
        {
          title: 'Sommet',
          links: [
            { id: 'f-stats', label: 'Envergure', href: '#stats' },
            { id: 'f-featured', label: 'Publications', href: '#featured-content' },
            { id: 'f-partners', label: 'Partenaires', href: '#partners' },
            { id: 'f-countdown', label: 'Date d’ouverture', href: '#footer-countdown' },
          ],
        },
      ],
      socialHeading: 'Réseaux',
      socialLinks: [
        { id: 's-li', label: 'LinkedIn', href: '#footer' },
        { id: 's-x', label: 'X / Twitter', href: '#footer' },
        { id: 's-yt', label: 'YouTube', href: '#footer' },
        { id: 's-ig', label: 'Instagram', href: '#footer' },
      ],
      languageLabel: 'Langue',
      languageToggleText: 'Français / English',
      megaCtaTitle: 'Réservez votre place à la table.',
      megaCtaLabel: 'Obtenir des billets',
      copyright: '© 2027 Sommet NORTHBOUND · Montréal, Québec',
      legalLinks: [
        { id: 'privacy', label: 'Confidentialité', href: '#hero' },
        { id: 'terms', label: 'Code de conduite', href: '#hero' },
      ],
    },
  },
};
