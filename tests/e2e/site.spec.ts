import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('NORTHBOUND 12th Production Verification', () => {
  test('renders single semantic h1, structured JSON-LD, and zero runtime errors on desktop and mobile', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });
    page.on('pageerror', (err) => {
      pageErrors.push(err.message);
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    await expect(page.locator('h1')).toHaveCount(1);

    const jsonLdRaw = await page.locator('script[type="application/ld+json"]').textContent();
    expect(jsonLdRaw).toBeTruthy();
    const jsonLd = JSON.parse(jsonLdRaw ?? '{}') as {
      '@type'?: string;
      offers?: Array<{ price?: number }>;
    };
    expect(jsonLd['@type']).toBe('Event');
    expect(jsonLd.offers?.length).toBe(3);

    await page.setViewportSize({ width: 375, height: 812 });
    await page.waitForTimeout(150);
    await expect(page.locator('h1')).toHaveCount(1);

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test('supports keyboard focus trapping in drawers, EN/FR toggle, and UTM checkout links', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    const menuButton = page.getByRole('button', { name: 'Open navigation menu' });
    await menuButton.click();

    const navDialog = page.getByRole('dialog', { name: 'Summit Directory' });
    await expect(navDialog).toBeVisible();

    await page.keyboard.press('Tab');
    const activeInsideNav = await page.evaluate(() =>
      Boolean(document.activeElement?.closest('[role="dialog"]'))
    );
    expect(activeInsideNav).toBe(true);

    await page.keyboard.press('Escape');
    await expect(navDialog).toBeHidden();
    await expect(menuButton).toBeFocused();

    // Switch language to French using Header rail button
    await page
      .getByRole('banner')
      .getByRole('button', { name: /Switch language to French/i })
      .click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');

    // Open Tickets Drawer and inspect UTM checkout URL
    const passesButton = page.getByRole('button', { name: 'Billets' }).first();
    await passesButton.click();

    const ticketsDialog = page.getByRole('dialog', { name: 'Laissez-passer' });
    await expect(ticketsDialog).toBeVisible();

    const checkoutLink = ticketsDialog.getByRole('link', {
      name: /Poursuivre vers la billetterie/i,
    });
    await expect(checkoutLink).toHaveAttribute('rel', 'noopener noreferrer');
    const href = await checkoutLink.getAttribute('href');
    expect(href).toContain('https://tickets.northbound-summit.com/2027');
    expect(href).toContain('locale=fr');
    expect(href).toContain('utm_source=northbound_web');

    await page.keyboard.press('Escape');
    await expect(ticketsDialog).toBeHidden();
  });

  test('supports TabbedCarousel keyboard navigation, Highlights controls, and Footer newsletter API contract', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    // TabbedCarousel roving keyboard controls
    const labsTab = page.getByRole('tab', { name: 'Labs' });
    await labsTab.scrollIntoViewIfNeeded();
    await labsTab.click();
    await expect(labsTab).toHaveAttribute('aria-selected', 'true');
    await labsTab.press('ArrowRight');
    const perfTab = page.getByRole('tab', { name: 'Performances' });
    await expect(perfTab).toHaveAttribute('aria-selected', 'true');

    // Highlights next control advances progress slider
    const highlightsSlider = page.getByRole('slider', { name: /Highlights carousel progress/i });
    await highlightsSlider.scrollIntoViewIfNeeded();
    await expect(highlightsSlider).toHaveAttribute('aria-valuenow', '1');
    await page.getByRole('button', { name: 'Next highlight' }).click();
    await expect(highlightsSlider).not.toHaveAttribute('aria-valuenow', '1');

    // Footer newsletter client validation + POST /api/newsletter payload verification
    const footer = page.locator('#footer');
    await footer.scrollIntoViewIfNeeded();
    const emailInput = page.locator('#footer-newsletter-email');
    const submitBtn = footer.getByRole('button', { name: 'Subscribe' });

    await emailInput.fill('invalid-email');
    await submitBtn.click();
    await expect(footer.getByRole('alert')).toBeVisible();

    let capturedPayload: Record<string, unknown> | null = null;
    await page.route('**/api/newsletter', async (route) => {
      capturedPayload = route.request().postDataJSON() as Record<string, unknown>;
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ ok: true, accepted: true, locale: 'en' }),
      });
    });

    await emailInput.fill('lead@northbound.ca');
    await submitBtn.click();
    await expect(footer.getByRole('status')).toContainText('Subscribed');
    expect(capturedPayload).toEqual({
      email: 'lead@northbound.ca',
      locale: 'en',
      company: '',
    });
  });

  test('maintains zero horizontal overflow across 9 target viewports', async ({ page }) => {
    const widths = [320, 375, 414, 768, 1024, 1280, 1440, 1920, 2560];
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      await page.waitForTimeout(80);
      const metrics = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(
        metrics.scrollWidth,
        `Horizontal overflow detected at ${width}px (scrollWidth=${metrics.scrollWidth})`
      ).toBeLessThanOrEqual(metrics.innerWidth);
    }
  });

  test('renders visible unpinned content immediately when prefers-reduced-motion is reduce', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const heroOpacity = await page.locator('#hero').evaluate((el) => getComputedStyle(el).opacity);
    expect(heroOpacity).toBe('1');

    const wordsSection = page.locator('#words-carousel');
    await wordsSection.scrollIntoViewIfNeeded();
    const wordsHeight = await wordsSection.evaluate((el) => el.getBoundingClientRect().height);
    expect(wordsHeight).toBeLessThan(900);
  });

  test('passes Axe WCAG 2.2 AA scan with zero critical or serious violations', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();

    const blocking = results.violations.filter(
      (v) => v.impact === 'critical' || v.impact === 'serious'
    );
    expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
  });
});
