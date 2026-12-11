import { test, expect, type Page } from '@playwright/test';

const PROJECT_SLUGS = [
  'pdf2musescore',
  'ai-smart-router',
  'core-surge',
  'handover-protocol',
  'factory-incident-tracking',
  'stackscore-lab',
  'musicxml-instruments',
] as const;

const PRIVATE_REPO_PATTERNS = [
  'github.com/tomermayost/core-surge',
  'github.com/tomermayost/handover-protocol',
  'github.com/tomermayost/Factory-incident-tracking',
  'github.com/tomermayost/AI-Smart-Router',
  'github.com/tomermayost/affiliate-growth-engine',
];

async function assertNoBrokenImages(page: Page): Promise<void> {
  const broken = await page.evaluate(async () => {
    const imgs = Array.from(document.querySelectorAll('img'));
    await Promise.all(
      imgs.map((img) => {
        if (img.loading === 'lazy') {
          img.loading = 'eager';
        }
        img.scrollIntoView();
        if (img.complete) return Promise.resolve();
        return new Promise<void>((resolve) => {
          img.addEventListener('load', () => resolve(), { once: true });
          img.addEventListener('error', () => resolve(), { once: true });
        });
      }),
    );
    window.scrollTo(0, 0);
    return imgs
      .filter((img) => !img.complete || img.naturalWidth === 0)
      .map((img) => img.getAttribute('src') || 'unknown');
  });
  expect(broken, `Broken images detected: ${broken.join(', ')}`).toEqual([]);
}

async function assertNoHorizontalOverflow(page: Page): Promise<void> {
  const overflow = await page.evaluate(() => {
    return document.documentElement.scrollWidth - window.innerWidth;
  });
  expect(overflow, `Horizontal overflow detected: ${overflow}px`).toBeLessThanOrEqual(2);
}

test.describe('Bilingual Dual-Audience Portfolio E2E', () => {
  test('default root loads Hebrew RTL hub with both audience tracks and zero errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));

    const response = await page.goto('/');
    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', 'he');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.getByTestId('hub-cta-freelance')).toBeVisible();
    await expect(page.getByTestId('hub-cta-employers')).toBeVisible();

    await assertNoBrokenImages(page);
    await assertNoHorizontalOverflow(page);

    const headerHeight = await page.locator('header').evaluate((el) => el.getBoundingClientRect().height);
    expect(headerHeight, `Sticky header too tall: ${headerHeight}px`).toBeLessThanOrEqual(100);

    expect(errors).toEqual([]);
  });

  test('language switcher preserves route across hub, freelance, employers, and case study', async ({ page }) => {
    await page.goto('/he/freelance');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await page.getByTestId('lang-switch').click();
    await expect(page).toHaveURL(/\/en\/freelance\/?$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');

    await page.getByTestId('nav-employers').click();
    await expect(page).toHaveURL(/\/en\/employers\/?$/);
    await page.getByTestId('lang-switch').click();
    await expect(page).toHaveURL(/\/he\/employers\/?$/);
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');

    await page.goto('/he/projects/pdf2musescore');
    await page.getByTestId('lang-switch').click();
    await expect(page).toHaveURL(/\/en\/projects\/pdf2musescore\/?$/);
    await expect(page.locator('h1')).toContainText('PDF2MuseScore');
  });

  test('freelance and employers pages render cleanly with verified contact links in both locales', async ({ page }) => {
    for (const route of ['/he/freelance', '/en/freelance', '/he/employers', '/en/employers']) {
      const errors: string[] = [];
      page.on('pageerror', (err) => errors.push(err.message));

      const response = await page.goto(route);
      expect(response?.status(), `Route ${route} failed`).toBe(200);
      await expect(page.getByTestId('contact-email')).toHaveAttribute(
        'href',
        'mailto:tmayost@gmail.com',
      );
      await expect(page.getByTestId('contact-linkedin')).toHaveAttribute(
        'href',
        'https://www.linkedin.com/in/tomer-mayost/',
      );
      await expect(page.getByTestId('contact-github')).toHaveAttribute(
        'href',
        'https://github.com/tomermayost',
      );

      await assertNoBrokenImages(page);
      await assertNoHorizontalOverflow(page);

      const badMetrics = await page.evaluate(() => {
        const nodes = Array.from(document.querySelectorAll('[data-metric-value]'));
        return nodes
          .filter((el) => {
            const txt = (el.textContent || '').trim();
            const hasHebrew = /[\u0590-\u05FF]/.test(txt);
            return !hasHebrew && el.getAttribute('dir') !== 'ltr';
          })
          .map((el) => el.textContent);
      });
      expect(badMetrics, `Non-Hebrew metric values missing dir="ltr" on ${route}`).toEqual([]);
      expect(errors).toEqual([]);
    }
  });

  test('employers page interactive tech-tag filter narrows and resets projects', async ({ page }) => {
    await page.goto('/en/employers');
    const visibleCards = page.locator('[data-project-card]:not(.hidden)');
    await expect(visibleCards).toHaveCount(7);

    await page.locator('[data-tag-filter="Python"]').click();
    await expect(visibleCards).toHaveCount(2);

    await page.locator('[data-tag-filter="Go & Infra"]').click();
    await expect(visibleCards).toHaveCount(1);

    await page.locator('[data-tag-filter="all"]').click();
    await expect(visibleCards).toHaveCount(7);
  });

  test('all 14 bilingual project case study pages load cleanly with diagrams, images, and safe links', async ({ page }) => {
    for (const locale of ['he', 'en'] as const) {
      for (const slug of PROJECT_SLUGS) {
        const route = `/${locale}/projects/${slug}`;
        const response = await page.goto(route);
        expect(response?.status(), `Failed loading ${route}`).toBe(200);
        await expect(page.locator('html')).toHaveAttribute('lang', locale);
        await expect(page.locator('html')).toHaveAttribute('dir', locale === 'he' ? 'rtl' : 'ltr');
        await expect(page.locator('h1')).toBeVisible();

        await assertNoBrokenImages(page);
        await assertNoHorizontalOverflow(page);

        const hrefs = await page.evaluate(() =>
          Array.from(document.querySelectorAll('a[href]')).map((a) => a.getAttribute('href') || ''),
        );
        for (const privatePattern of PRIVATE_REPO_PATTERNS) {
          expect(
            hrefs.some((h) => h.includes(privatePattern)),
            `Private repo link leaked on ${route}: ${privatePattern}`,
          ).toBe(false);
        }

        if (slug === 'pdf2musescore') {
          expect(hrefs).toContain('https://github.com/tomermayost/pdf2musescore');
          expect(hrefs).toContain('https://apps.microsoft.com/detail/9N6NCBWM3BHT');
        }
        if (slug === 'musicxml-instruments') {
          expect(hrefs).toContain('https://github.com/tomermayost/musicxml-instruments');
        }
      }
    }
  });
});
