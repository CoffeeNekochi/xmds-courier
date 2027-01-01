import { chromium } from 'playwright';

const BASE_URL = process.env.VERIFY_BASE_URL || 'http://127.0.0.1:4321';
const ROUTES = [
  { path: '/', expectedWorld: 'memorial', expectedLayout: 'showcase' },
  { path: '/characters', expectedWorld: 'memorial', expectedLayout: 'showcase' },
  { path: '/story', expectedWorld: 'memorial', expectedLayout: 'showcase' },
  { path: '/units', expectedWorld: 'nocturnal', expectedLayout: 'utility' },
  { path: '/guide', expectedWorld: 'nocturnal', expectedLayout: 'utility' },
];

async function main() {
  const browser = await chromium.launch({ headless: true });
  const errors = [];

  try {
    // 1. Desktop checks: world themes, meta tags, ?env=tutu_ps, OST drawer & cross-page DOM persistence
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();

    const firstPartyErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const text = msg.text();
        if (!text.includes('spotify.com')) {
          firstPartyErrors.push(`console.error: ${text}`);
        }
      }
    });
    page.on('response', (res) => {
      if (res.url().startsWith(BASE_URL) && res.status() >= 400) {
        firstPartyErrors.push(`HTTP ${res.status()} on ${res.url()}`);
      }
    });

    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });

    const homeCheck = await page.evaluate(() => {
      const world = document.documentElement.dataset.world;
      const bg = getComputedStyle(document.body).backgroundColor;
      const colorSchemeMeta = document
        .querySelector('meta[name="color-scheme"]')
        ?.getAttribute('content');
      const hasDarkreaderLock = Boolean(document.querySelector('meta[name="darkreader-lock"]'));
      const navLinks = Array.from(document.querySelectorAll('header nav a')).map((a) =>
        (a.textContent || '').trim(),
      );
      const brokenImgs = Array.from(document.querySelectorAll('img')).filter(
        (img) => !img.complete || img.naturalWidth === 0,
      ).length;
      const hasLegacyFooter = (document.querySelector('footer')?.textContent || '').includes(
        '原・消滅都市小粉絲',
      );
      return {
        world,
        bg,
        colorSchemeMeta,
        hasDarkreaderLock,
        navLinks,
        brokenImgs,
        hasLegacyFooter,
      };
    });

    console.log('[verify:site] Home check:', JSON.stringify(homeCheck));
    if (homeCheck.world !== 'memorial') errors.push(`Home world expected memorial, got ${homeCheck.world}`);
    if (homeCheck.bg !== 'rgb(255, 255, 255)') errors.push(`Home bg expected rgb(255, 255, 255), got ${homeCheck.bg}`);
    if (homeCheck.colorSchemeMeta !== 'only light')
      errors.push(`Home color-scheme meta expected "only light", got "${homeCheck.colorSchemeMeta}"`);
    if (!homeCheck.hasDarkreaderLock) errors.push('Missing <meta name="darkreader-lock"> on /');
    if (homeCheck.brokenImgs > 0) errors.push(`Broken images on /: ${homeCheck.brokenImgs}`);
    if (!homeCheck.hasLegacyFooter) errors.push('Footer missing 原・消滅都市小粉絲');

    const expectedNav = ['角色舞台', '劇情整理', '雙語圖鑑', '新手教學'];
    if (JSON.stringify(homeCheck.navLinks) !== JSON.stringify(expectedNav)) {
      errors.push(`Nav links mismatch: expected ${expectedNav.join(',')}, got ${homeCheck.navLinks.join(',')}`);
    }

    // Test ?env=tutu_ps visual safety switch
    await page.click('[data-env-btn="tutu_ps"]');
    await page.waitForTimeout(150);
    const tutuState = await page.evaluate(() => ({
      search: window.location.search,
      world: document.documentElement.dataset.world,
      bg: getComputedStyle(document.body).backgroundColor,
      bannerHidden: document.querySelector('[data-env-banner]')?.hasAttribute('hidden'),
    }));
    console.log('[verify:site] tutu_ps switch:', JSON.stringify(tutuState));
    if (!tutuState.search.includes('env=tutu_ps') || tutuState.world !== 'nocturnal' || tutuState.bannerHidden) {
      errors.push(`tutu_ps visual safety switch failed: ${JSON.stringify(tutuState)}`);
    }

    await page.click('[data-env-btn="offline"]');
    await page.waitForTimeout(150);
    const backOfflineWorld = await page.evaluate(() => document.documentElement.dataset.world);
    if (backOfflineWorld !== 'memorial') {
      errors.push(`Expected return to memorial on offline switch, got ${backOfflineWorld}`);
    }

    // Test expandable persistent Spotify OST bar
    await page.click('[data-testid="ost-toggle-btn"]');
    await page.waitForSelector('iframe[src*="open.spotify.com/embed/album/1GIqIa6wwu2AnuEUpamRPA"]', {
      timeout: 5000,
    });
    await page.evaluate(() => {
      // @ts-ignore
      window.__ostIframeRef = document.querySelector('iframe[src*="open.spotify.com/embed"]');
    });
    await page.waitForTimeout(1500);
    const beforeNavUptime = await page.textContent('[data-testid="ost-persist-uptime"]');

    // Collapse drawer and verify iframe stays mounted
    await page.click('[data-testid="ost-toggle-btn"]');
    await page.waitForTimeout(250);
    const keptMountedWhenCollapsed = await page.evaluate(
      // @ts-ignore
      () => document.querySelector('iframe[src*="open.spotify.com/embed"]') === window.__ostIframeRef,
    );
    if (!keptMountedWhenCollapsed) {
      errors.push('Spotify iframe unmounted when OST bar was collapsed!');
    }

    // Client-side navigation / (memorial) -> /units (nocturnal) and verify exact DOM node persistence
    await page.click('header nav a[href="/units"]');
    await page.waitForURL('**/units', { timeout: 10000 });
    await page.waitForTimeout(1200);

    const afterNav = await page.evaluate(() => ({
      world: document.documentElement.dataset.world,
      layout: document.querySelector('main')?.getAttribute('data-layout'),
      sameIframeNode:
        // @ts-ignore
        document.querySelector('iframe[src*="open.spotify.com/embed"]') === window.__ostIframeRef,
      uptime: document.querySelector('[data-testid="ost-persist-uptime"]')?.textContent?.trim(),
      brokenImgs: Array.from(document.querySelectorAll('img')).filter(
        (img) => !img.complete || img.naturalWidth === 0,
      ).length,
    }));
    console.log('[verify:site] After / -> /units navigation:', JSON.stringify({ beforeNavUptime, ...afterNav }));
    if (afterNav.world !== 'nocturnal') errors.push(`/units world expected nocturnal, got ${afterNav.world}`);
    if (afterNav.layout !== 'utility') errors.push(`/units layout expected utility, got ${afterNav.layout}`);
    if (!afterNav.sameIframeNode) errors.push('OST Spotify iframe did NOT persist across / -> /units navigation!');
    if (afterNav.brokenImgs > 0) errors.push(`Broken images on /units: ${afterNav.brokenImgs}`);

    if (firstPartyErrors.length > 0) {
      errors.push(...firstPartyErrors);
    }
    await context.close();

    // 2. 375px Mobile Viewport overflow & world/layout checks across ALL 5 routes
    const mobileContext = await browser.newContext({ viewport: { width: 375, height: 812 } });
    const mobilePage = await mobileContext.newPage();

    for (const route of ROUTES) {
      await mobilePage.goto(`${BASE_URL}${route.path}`, { waitUntil: 'networkidle' });
      const m = await mobilePage.evaluate(() => ({
        world: document.documentElement.dataset.world,
        layout: document.querySelector('main')?.getAttribute('data-layout'),
        innerWidth: window.innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        brokenImgs: Array.from(document.querySelectorAll('img')).filter(
          (img) => !img.complete || img.naturalWidth === 0,
        ).length,
      }));
      console.log(`[verify:site] Mobile 375px ${route.path}:`, JSON.stringify(m));
      if (m.world !== route.expectedWorld) {
        errors.push(`Mobile ${route.path} world expected ${route.expectedWorld}, got ${m.world}`);
      }
      if (m.layout !== route.expectedLayout) {
        errors.push(`Mobile ${route.path} layout expected ${route.expectedLayout}, got ${m.layout}`);
      }
      if (m.scrollWidth > m.innerWidth) {
        errors.push(`Mobile ${route.path} horizontal overflow: scrollWidth=${m.scrollWidth} > innerWidth=${m.innerWidth}`);
      }
      if (m.brokenImgs > 0) {
        errors.push(`Mobile ${route.path} broken images: ${m.brokenImgs}`);
      }
    }
    await mobileContext.close();
  } finally {
    await browser.close();
  }

  if (errors.length > 0) {
    console.error(`[verify:site] FAILED with ${errors.length} error(s):`);
    for (const err of errors) console.error(`  - ${err}`);
    process.exit(1);
  }
  console.log('[verify:site] PASS — All desktop, dual-world, ?env=tutu_ps, OST persist, and 375px mobile checks passed.');
}

main();
