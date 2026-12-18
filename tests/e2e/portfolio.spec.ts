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

test.describe('Client-facing bilingual portfolio E2E', () => {
  test('root loads the English LTR landing page by default with every section and zero errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));

    const response = await page.goto('/');
    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
    await expect(page.getByTestId('hero-cta')).toBeVisible();
    for (const id of ['services', 'engineering', 'work', 'testimonial', 'process', 'about', 'faq', 'contact']) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }
    await expect(page.locator('[data-project-card]')).toHaveCount(PROJECT_SLUGS.length);

    await assertNoBrokenImages(page);
    await assertNoHorizontalOverflow(page);

    const headerHeight = await page.locator('header').evaluate((el) => el.getBoundingClientRect().height);
    expect(headerHeight, `Sticky header too tall: ${headerHeight}px`).toBeLessThanOrEqual(100);

    expect(errors).toEqual([]);
  });

  test('Hebrew landing page (/he) loads RTL with every section and zero errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));

    const response = await page.goto('/he');
    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', 'he');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.getByTestId('hero-cta')).toBeVisible();
    for (const id of ['services', 'engineering', 'work', 'testimonial', 'process', 'about', 'faq', 'contact']) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }
    await expect(page.locator('[data-project-card]')).toHaveCount(PROJECT_SLUGS.length);

    await assertNoBrokenImages(page);
    await assertNoHorizontalOverflow(page);
    expect(errors).toEqual([]);
  });

  test('landing pages expose working contact links in both locales', async ({ page }) => {
    for (const route of ['/he', '/en']) {
      const errors: string[] = [];
      page.on('pageerror', (err) => errors.push(err.message));

      const response = await page.goto(route);
      expect(response?.status(), `Route ${route} failed`).toBe(200);
      await expect(page.getByTestId('contact-email')).toHaveAttribute('href', /^mailto:tmayost@gmail\.com\?subject=.+/);
      await expect(page.getByTestId('contact-linkedin')).toHaveAttribute(
        'href',
        'https://www.linkedin.com/in/tomer-mayost/',
      );

      await assertNoBrokenImages(page);
      await assertNoHorizontalOverflow(page);
      expect(errors).toEqual([]);
    }
  });

  test('language switcher preserves route on the landing page and case studies', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('lang-switch').click();
    await expect(page).toHaveURL(/\/he\/?$/);
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');

    await page.getByTestId('lang-switch').click();
    await expect(page).toHaveURL(/\/en\/?$/);
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');

    await page.goto('/he/projects/pdf2musescore');
    await page.getByTestId('lang-switch').click();
    await expect(page).toHaveURL(/\/en\/projects\/pdf2musescore\/?$/);
    await expect(page.locator('h1')).toContainText('PDF2MuseScore');
  });

  test('project cards are clickable anywhere and keep secondary links on top', async ({ page }) => {
    for (const locale of ['he', 'en'] as const) {
      for (const target of ['[data-card-cta]', 'img', 'p.text-muted'] as const) {
        await page.goto(`/${locale}/`);
        const card = page.locator('[data-project-card]').nth(1);
        const slug = await card.getAttribute('data-project-slug');
        const part = card.locator(target).first();
        await part.scrollIntoViewIfNeeded();
        // Click at the element's position, the way a visitor would; the card link layer sits above it.
        const box = await part.boundingBox();
        expect(box, `${target} should be visible`).not.toBeNull();
        await page.mouse.click(box!.x + box!.width / 2, box!.y + box!.height / 2);
        await expect(page, `click on ${target} in ${locale}`).toHaveURL(new RegExp(`/${locale}/projects/${slug}/?$`));
      }

      await page.goto(`/${locale}/`);
      const cards = page.locator('[data-project-card]');
      // One keyboard stop per card for the case study, plus only genuinely different destinations.
      const caseStudyStops = await cards.evaluateAll((els) =>
        els.map((el) => {
          const href = el.querySelector('.card-link')?.getAttribute('href');
          return Array.from(el.querySelectorAll('a')).filter((a) => a.getAttribute('href') === href && a.tabIndex >= 0).length;
        }),
      );
      expect(caseStudyStops.every((n) => n === 1)).toBe(true);

      const repoLink = page.locator('[data-project-slug="pdf2musescore"] a[href="https://github.com/tomermayost/pdf2musescore"]');
      await repoLink.scrollIntoViewIfNeeded();
      const onTop = await repoLink.evaluate((el) => {
        const r = el.getBoundingClientRect();
        const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        return hit === el || el.contains(hit);
      });
      expect(onTop, 'GitHub link must stay clickable above the card link').toBe(true);
    }
  });

  test('old freelance and employers links redirect to the landing page', async ({ page }) => {
    for (const [from, to] of [
      ['/he/freelance', /\/he\/?$/],
      ['/en/employers', /\/en\/?$/],
    ] as const) {
      await page.goto(from);
      await expect(page).toHaveURL(to);
      await expect(page.getByTestId('hero-cta')).toBeVisible();
    }
  });

  test('all 14 bilingual project case study pages load cleanly with images and safe links', async ({ page }) => {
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
          expect(hrefs).toContain('https://pypi.org/project/musicxml-instruments/');
        }
      }
    }
  });
});

test.describe('search engine basics', () => {
  test('root page exposes English canonical, x-default, og:site_name, and full entity sameAs', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/en\/$/);
    await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute('href', /\/en\/$/);
    await expect(page.locator('link[rel="alternate"][hreflang="he"]')).toHaveAttribute('href', /\/he\/$/);
    await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute('content', /Tomer Mayost.*תומר מיוסט/);
    const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
    expect(jsonLd).toContain('https://www.linkedin.com/in/tomer-mayost/');
    expect(jsonLd).toContain('https://github.com/tomermayost');
    expect(jsonLd).toContain('https://stackoverflow.com/users/tomer-mayost');
  });

  test('Hebrew landing page names Tomer in both languages and is indexable', async ({ page }) => {
    await page.goto('/he/');
    await expect(page).toHaveTitle(/תומר מיוסט.*Tomer Mayost/);
    await expect(page.locator('h1')).toContainText('תומר מיוסט');
    await expect(page.locator('h1')).toContainText('Tomer Mayost');
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/he\/$/);
    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', /\/en\/$/);
    const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
    expect(jsonLd).toContain('https://www.linkedin.com/in/tomer-mayost/');
    expect(jsonLd).toContain('https://github.com/tomermayost');
    expect(jsonLd).toContain('https://stackoverflow.com/users/tomer-mayost');
  });

  test('project case study exposes structured data linking author and store listing', async ({ page }) => {
    await page.goto('/he/projects/pdf2musescore');
    const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
    expect(jsonLd).toContain('https://apps.microsoft.com/detail/9N6NCBWM3BHT');
    expect(jsonLd).toContain('תומר מיוסט');
  });

  test('sitemap lists both landing pages with English x-default', async ({ request }) => {
    const body = await (await request.get('/sitemap.xml')).text();
    expect(body).toContain('/he/</loc>');
    expect(body).toContain('/en/</loc>');
    expect(body).toContain('hreflang="x-default" href="https://tomermayost.github.io/en/"');
  });

  test('llms.txt exposes structured bilingual GEO/AEO index with zero private repo leaks', async ({ request, page }) => {
    const res = await request.get('/llms.txt');
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toContain('text/plain');
    const body = await res.text();
    expect(body.startsWith('# Tomer Mayost (תומר מיוסט)')).toBe(true);
    expect(body).toContain('## Services');
    expect(body).toContain('/en/projects/factory-incident-tracking/');
    expect(body).toContain('/he/projects/factory-incident-tracking/');
    for (const privatePattern of PRIVATE_REPO_PATTERNS) {
      expect(body).not.toContain(privatePattern);
    }

    await page.goto('/he/');
    const heJsonLd = await page.locator('script[type="application/ld+json"]').textContent();
    expect(heJsonLd).toContain('"@type":"Service"');
    expect(heJsonLd).toContain('"@type":"FAQPage"');
    expect(heJsonLd).toContain('מערכות ניהול לעסק');
  });
});

test.describe('motion', () => {
  for (const locale of ['he', 'en'] as const) {
    test(`process pipeline starts empty and fills step by step (${locale})`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await page.goto(`/${locale}/`);
      const pipe = page.locator('[data-pipeline]');
      await expect(pipe).toHaveAttribute('data-armed', '');
      // Bring the pipeline's top just inside the bottom of the screen.
      await page.evaluate(() => {
        const el = document.querySelector('[data-pipeline]')!;
        scrollTo(0, el.getBoundingClientRect().top + scrollY - innerHeight * 0.8);
      });
      await page.waitForTimeout(400);
      const atEntry = await page.evaluate(() =>
        [...document.querySelectorAll<HTMLElement>('.pipe-step')].map((s) => ({
          f: Number(s.style.getPropertyValue('--f') || 0),
          done: s.hasAttribute('data-done'),
        })),
      );
      expect(atEntry[0].f).toBeLessThan(0.5);
      expect(atEntry[2].done).toBe(false);
      expect(atEntry[3].done).toBe(false);
      // Once its last stage is well inside the screen, every stage completes.
      await page.evaluate(() => {
        const el = document.querySelector('[data-pipeline]')!;
        scrollTo(0, el.getBoundingClientRect().bottom + scrollY - innerHeight * 0.3);
      });
      await expect(page.locator('.pipe-step[data-done]')).toHaveCount(4, { timeout: 6000 });
    });
  }

  test('reduced motion shows the pipeline complete', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/he/');
    await expect(page.locator('[data-pipeline]')).not.toHaveAttribute('data-armed', '');
  });
});

test.describe('engineering x-ray', () => {
  for (const locale of ['he', 'en'] as const) {
    test(`switching project replays the separation from a single screenshot (${locale})`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await page.goto(`/${locale}/`);
      const root = page.locator('[data-xray]');
      await expect(root).toHaveAttribute('data-armed', '');
      await root.scrollIntoViewIfNeeded();
      // The scene plays on its own: the first project separates.
      await expect(page.locator('[data-xray-scene="0"]')).toHaveAttribute('data-open', '', { timeout: 4000 });
      for (const k of [1, 2, 2]) {
        await page.locator(`[data-xray-tab="${k}"]`).click();
        await expect(page.locator(`[data-xray-tab="${k}"]`)).toHaveAttribute('aria-selected', 'true');
        // Right after the switch the layers are together...
        const collapsed = await page.evaluate((i) => {
          const scene = document.querySelector(`[data-xray-scene="${i}"]`)!;
          const shot = scene.querySelector('.xray-plate-shot')!;
          return { open: scene.hasAttribute('data-open'), z: getComputedStyle(shot).getPropertyValue('--z').trim() };
        }, k);
        expect(collapsed.open).toBe(false);
        expect(collapsed.z).toBe('4px');
        // ...then they separate again.
        await expect(page.locator(`[data-xray-scene="${k}"]`)).toHaveAttribute('data-open', '', { timeout: 2000 });
      }
      await expect(page.locator('[data-xray-scene][data-active]')).toHaveCount(1);
      await expect(page.locator('[data-xray-panel="2"]')).toBeVisible();
    });
  }
});

test.describe('navigation without redirects', () => {
  for (const [from, to] of [
    ['/en/', 'he'],
    ['/he/', 'en'],
    ['/en/projects/core-surge/', 'he'],
    ['/he/projects/core-surge/', 'en'],
  ] as const) {
    test(`language switch on ${from} links straight to the ${to} page`, async ({ page }) => {
      await page.goto(from);
      const link = page.locator(`header a[href*="/${to}/"]`).first();
      const href = (await link.getAttribute('href'))!;
      expect(href.endsWith('/')).toBe(true);
      // The link itself answers 200 with an HTML page, no redirect on the way.
      const response = await page.request.get(href, { maxRedirects: 0 });
      expect(response.status()).toBe(200);
      expect(response.headers()['content-type']).toContain('text/html');
      await link.click();
      await expect(page).toHaveURL(new RegExp(`/${to}/${from.split('/').slice(2).join('/')}$`));
      await expect(page.locator('html')).toHaveAttribute('lang', to);
    });
  }

  test('every internal page link ends with a slash', async ({ page }) => {
    for (const route of ['/he/', '/en/', '/he/projects/pdf2musescore/']) {
      await page.goto(route);
      const hrefs = await page.$$eval('a[href^="/"]', (as) => as.map((a) => a.getAttribute('href')!));
      for (const href of hrefs) {
        const path = href.split('#')[0];
        if (!path || /\.\w+$/.test(path)) continue;
        expect(path, `${href} on ${route}`).toMatch(/\/$/);
      }
    }
  });
});

test.describe('UX, accessibility, and conversion upgrades', () => {
  test('Bento grid leads with SMB business systems in both locales', async ({ page }) => {
    for (const route of ['/en/', '/he/']) {
      await page.goto(route);
      const slugs = await page
        .locator('[data-project-card]')
        .evaluateAll((els) => els.map((el) => el.getAttribute('data-project-slug')));
      expect(slugs.slice(0, 4)).toEqual([
        'factory-incident-tracking',
        'handover-protocol',
        'stackscore-lab',
        'ai-smart-router',
      ]);
    }
  });

  test('copy-email CTA copies address and announces accessible confirmation in both locales', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    for (const [route, expectedFeedback] of [
      ['/en/', 'Email copied'],
      ['/he/', 'המייל הועתק'],
    ] as const) {
      await page.goto(route);
      const copyBtn = page.getByTestId('copy-email').first();
      await copyBtn.scrollIntoViewIfNeeded();
      await copyBtn.click();
      await expect(copyBtn).toContainText(expectedFeedback);
      await expect(page.locator('[data-copy-live]').first()).toContainText('tmayost@gmail.com');
    }
  });

  test('mobile navigation menu opens, exposes section links, and closes on Escape', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/he/');
    const toggle = page.getByTestId('mobile-menu-toggle');
    const panel = page.getByTestId('mobile-nav-panel');
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(panel).toBeHidden();

    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(panel).toBeVisible();
    await expect(panel.locator('a[href*="#process"]')).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(panel).toBeHidden();
  });

  test('engineering x-ray exposes an accessible pause/play control', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/en/');
    const pauseBtn = page.getByTestId('xray-pause');
    await pauseBtn.scrollIntoViewIfNeeded();
    await expect(pauseBtn).toBeVisible();
    await expect(pauseBtn).toHaveAttribute('aria-pressed', 'false');
    await pauseBtn.click();
    await expect(pauseBtn).toHaveAttribute('aria-pressed', 'true');
    await pauseBtn.click();
    await expect(pauseBtn).toHaveAttribute('aria-pressed', 'false');
  });

  test('all landing and case-study images declare explicit width and height to prevent CLS', async ({ page }) => {
    for (const route of ['/en/', '/he/', '/en/projects/pdf2musescore/', '/he/projects/factory-incident-tracking/']) {
      await page.goto(route);
      const missingDims = await page.$$eval('img', (imgs) =>
        imgs
          .filter((img) => {
            const w = Number(img.getAttribute('width'));
            const h = Number(img.getAttribute('height'));
            return !Number.isFinite(w) || w <= 0 || !Number.isFinite(h) || h <= 0;
          })
          .map((img) => img.getAttribute('src') || 'unknown'),
      );
      expect(missingDims, `Images missing width/height on ${route}`).toEqual([]);
    }
  });

  test('case-study architecture diagram opens in accessible zoom dialog and closes on Escape', async ({ page }) => {
    await page.goto('/he/projects/factory-incident-tracking/');
    const trigger = page.getByTestId('diagram-zoom-trigger');
    const dialog = page.getByTestId('media-lightbox');
    await trigger.scrollIntoViewIfNeeded();
    await expect(dialog).toBeHidden();

    await trigger.click();
    await expect(dialog).toBeVisible();
    await expect(dialog.locator('[data-lightbox-img]')).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('FAQ accordion toggles answers and work divider hides when filtered', async ({ page }) => {
    for (const route of ['/he/', '/en/']) {
      await page.goto(route);
      const firstFaq = page.locator('#faq details').first();
      const summary = firstFaq.locator('summary');
      const answer = firstFaq.locator('p');
      await summary.scrollIntoViewIfNeeded();
      await expect(answer).toBeHidden();
      await summary.click();
      await expect(answer).toBeVisible();
      await summary.click();
      await expect(answer).toBeHidden();

      const divider = page.locator('[data-work-divider]');
      await expect(divider).toBeVisible();
      await page.locator('[data-work-filters] button[data-filter="business"]').click();
      await expect(divider).toBeHidden();
      await page.locator('[data-work-filters] button[data-filter="all"]').click();
      await expect(divider).toBeVisible();
    }
  });
});
