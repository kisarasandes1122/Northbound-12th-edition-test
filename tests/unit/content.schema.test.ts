import { describe, expect, it } from 'vitest';
import { buildCheckoutUrl } from '../../src/components/layout/TicketsPanel';
import { SITE_CONTENT } from '../../src/content/content';
import { BilingualContentSchema, SiteContentSchema } from '../../src/content/schema';

describe('SITE_CONTENT schema and data integrity', () => {
  it('validates both en and fr locales against BilingualContentSchema', () => {
    const parsed = BilingualContentSchema.safeParse(SITE_CONTENT);
    expect(parsed.success).toBe(true);
    expect(SiteContentSchema.safeParse(SITE_CONTENT.en).success).toBe(true);
    expect(SiteContentSchema.safeParse(SITE_CONTENT.fr).success).toBe(true);
  });

  it('contains unique IDs across interactive collections in both locales', () => {
    for (const locale of ['en', 'fr'] as const) {
      const content = SITE_CONTENT[locale];
      const tierIds = content.ticketsPanel.tiers.map((t) => t.id);
      const speakerIds = content.speakers.items.map((s) => s.id);
      const trackIds = content.tabbedCarousel.tracks.map((t) => t.id);
      const cardIds = content.highlights.cards.map((c) => c.id);
      const partnerIds = content.partners.items.map((p) => p.id);

      expect(new Set(tierIds).size).toBe(tierIds.length);
      expect(new Set(speakerIds).size).toBe(speakerIds.length);
      expect(new Set(trackIds).size).toBe(trackIds.length);
      expect(new Set(cardIds).size).toBe(cardIds.length);
      expect(new Set(partnerIds).size).toBe(partnerIds.length);
    }
  });

  it('builds safe https UTM checkout URLs for ticket tiers', () => {
    const url = buildCheckoutUrl(SITE_CONTENT.en.ticketsPanel, 'executive', 'fr');
    expect(url).not.toBeNull();
    const parsed = new URL(url ?? '');
    expect(parsed.protocol).toBe('https:');
    expect(parsed.searchParams.get('tier')).toBe('executive');
    expect(parsed.searchParams.get('locale')).toBe('fr');
    expect(parsed.searchParams.get('utm_source')).toBe('northbound_web');
    expect(parsed.searchParams.get('utm_medium')).toBe('pass_drawer');
    expect(parsed.searchParams.get('utm_campaign')).toBe('montreal_12th_edition');
    expect(parsed.searchParams.get('utm_content')).toBe('executive');
  });
});
