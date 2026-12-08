import { StrictMode } from 'react';
import { renderToReadableStream } from 'react-dom/server';
import App from './App.tsx';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { SITE_CONTENT } from './content/content';

export async function render(): Promise<string> {
  const stream = await renderToReadableStream(
    <StrictMode>
      <ErrorBoundary scope="app">
        <App />
      </ErrorBoundary>
    </StrictMode>
  );
  await stream.allReady;
  return await new Response(stream).text();
}

export function buildEventJsonLd(siteUrl: string): string {
  const en = SITE_CONTENT.en;
  const normalizedUrl = siteUrl.replace(/\/+$/, '');
  const payload = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: `${en.meta.siteName} ${en.meta.edition}`,
    url: `${normalizedUrl}/`,
    image: `${normalizedUrl}/og-northbound-12th.jpg`,
    startDate: en.meta.eventStartIso,
    endDate: en.meta.eventEndIso,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    inLanguage: ['en', 'fr'],
    organizer: {
      '@type': 'Organization',
      name: `${en.meta.siteName} Summit`,
      url: `${normalizedUrl}/`,
    },
    location: {
      '@type': 'Place',
      name: en.meta.venue,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Montréal',
        addressRegion: 'QC',
        addressCountry: 'CA',
      },
    },
    offers: en.ticketsPanel.tiers.map((tier) => ({
      '@type': 'Offer',
      name: tier.name,
      price: tier.priceUsd,
      priceCurrency: en.ticketsPanel.currencyCode,
      availability: 'https://schema.org/InStock',
      url: `${en.ticketsPanel.checkoutBaseUrl}?tier=${tier.id}`,
    })),
    description: en.meta.jsonLdDescription,
  };
  return JSON.stringify(payload);
}
