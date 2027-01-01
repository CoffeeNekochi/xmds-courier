import { chromium } from 'playwright';

const BASE_URL = process.env.VERIFY_BASE_URL || 'http://127.0.0.1:4321';
const ROUTES = [
  { path: '/', expectedWorld: 'memorial', expectedLayout: 'showcase' },
  { path: '/characters', expectedWorld: 'memorial', expectedLayout: 'showcase' },
  { path: '/story', expectedWorld: 'memorial', expectedLayout: 'showcase' },
  { path: '/units', expectedWorld: 'nocturnal', expectedLayout: 'utility' },
  { path: '/guide', expectedWorld: 'nocturnal', expectedLayout: 'utility' },
  { path: '/coop', expectedWorld: 'nocturnal', expectedLayout: 'utility' },
];

async function main() {
  const browser = await chromium.launch({ headless: true });
  const errors = [];

  try {
    // 1. Desktop checks: Memorial Homepage, Nav + 協力回歸 (/coop), Character Stage interactions, OST DOM persistence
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
      const coopLinkText = (
        document.querySelector('[data-testid="nav-coop-link"]')?.textContent || ''
      ).trim();
      const hasDiamondRail = Boolean(document.querySelector('[data-testid="homepage-diamond-rail"]'));
      const brokenImgs = Array.from(document.querySelectorAll('img')).filter(
        (img) => !img.complete || img.naturalWidth === 0,
      ).length;
      const hasLegacyFooter = (document.querySelector('footer')?.textContent || '').includes(
        '原・消滅都市小粉絲',
      );
      const hasPrivateServerWord = (document.body.innerText || '').includes('私服');
      return {
        world,
        bg,
        colorSchemeMeta,
        hasDarkreaderLock,
        navLinks,
        coopLinkText,
        hasDiamondRail,
        brokenImgs,
        hasLegacyFooter,
        hasPrivateServerWord,
      };
    });

    console.log('[verify:site] Home check:', JSON.stringify(homeCheck));
    if (homeCheck.world !== 'memorial') errors.push(`Home world expected memorial, got ${homeCheck.world}`);
    if (homeCheck.bg !== 'rgb(255, 255, 255)') errors.push(`Home bg expected rgb(255, 255, 255), got ${homeCheck.bg}`);
    if (homeCheck.colorSchemeMeta !== 'only light')
      errors.push(`Home color-scheme meta expected "only light", got "${homeCheck.colorSchemeMeta}"`);
    if (!homeCheck.hasDarkreaderLock) errors.push('Missing <meta name="darkreader-lock"> on /');
    if (!homeCheck.hasDiamondRail) errors.push('Missing homepage diamond rail on /');
    if (homeCheck.coopLinkText !== '協力回歸')
      errors.push(`Expected coop nav link "協力回歸", got "${homeCheck.coopLinkText}"`);
    if (homeCheck.hasPrivateServerWord)
      errors.push('Found sensitive term "私服" in public homepage text!');
    if (homeCheck.brokenImgs > 0) errors.push(`Broken images on /: ${homeCheck.brokenImgs}`);
    if (!homeCheck.hasLegacyFooter) errors.push('Footer missing 原・消滅都市小粉絲');

    const expectedNav = ['角色舞台', '劇情整理', '雙語圖鑑', '新手教學'];
    if (JSON.stringify(homeCheck.navLinks) !== JSON.stringify(expectedNav)) {
      errors.push(`Nav links mismatch: expected ${expectedNav.join(',')}, got ${homeCheck.navLinks.join(',')}`);
    }

    // 2. Navigate to /characters & verify Character Stage interactions (button, keyboard ArrowRight, thumb click, OST trigger)
    await page.click('header nav a[href="/characters"]');
    await page.waitForURL('**/characters', { timeout: 10000 });
    await page.waitForSelector('[data-testid="character-active-name"]', { timeout: 5000 });

    const char0 = (await page.textContent('[data-testid="character-active-name"]'))?.trim();
    await page.click('[data-testid="character-next-btn"]');
    await page.waitForTimeout(380);
    const char1 = (await page.textContent('[data-testid="character-active-name"]'))?.trim();

    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(380);
    const char2 = (await page.textContent('[data-testid="character-active-name"]'))?.trim();

    await page.click('[data-testid="character-thumb-taiyo"]');
    await page.waitForTimeout(380);
    const charTaiyo = (await page.textContent('[data-testid="character-active-name"]'))?.trim();

    console.log(
      '[verify:site] Character stage transitions:',
      JSON.stringify({ char0, char1, char2, charTaiyo }),
    );
    if (char0 !== '拓也' || char1 !== '小雪' || char2 !== '極客' || charTaiyo !== '太陽') {
      errors.push(
        `Character stage transition mismatch: expected 拓也->小雪->極客->太陽, got ${char0}->${char1}->${char2}->${charTaiyo}`,
      );
    }

    // Trigger persistent Spotify OST directly from Character Stage button
    await page.click('[data-testid="character-ost-trigger"]');
    await page.waitForSelector('iframe[src*="open.spotify.com/embed/album/55y4z6CgNz5FO9d8nJ9qij"]', {
      timeout: 5000,
    });
    await page.evaluate(() => {
      // @ts-ignore
      window.__ostIframeRef = document.querySelector('iframe[src*="open.spotify.com/embed"]');
    });
    await page.waitForTimeout(1200);
    const beforeNavUptime = await page.textContent('[data-testid="ost-persist-uptime"]');

    // Collapse drawer & verify iframe stays mounted
    await page.click('[data-testid="ost-toggle-btn"]');
    await page.waitForTimeout(200);
    const keptMountedWhenCollapsed = await page.evaluate(
      // @ts-ignore
      () => document.querySelector('iframe[src*="open.spotify.com/embed"]') === window.__ostIframeRef,
    );
    if (!keptMountedWhenCollapsed) {
      errors.push('Spotify iframe unmounted when OST bar was collapsed!');
    }

    // 3. Navigate from /characters (memorial) -> /coop (nocturnal) via 協力回歸 button & verify DOM persistence
    await page.click('[data-testid="nav-coop-link"]');
    await page.waitForURL('**/coop', { timeout: 10000 });
    await page.waitForTimeout(1200);

    const afterCoopNav = await page.evaluate(() => ({
      world: document.documentElement.dataset.world,
      layout: document.querySelector('main')?.getAttribute('data-layout'),
      bg: getComputedStyle(document.body).backgroundColor,
      sameIframeNode:
        // @ts-ignore
        document.querySelector('iframe[src*="open.spotify.com/embed"]') === window.__ostIframeRef,
      uptime: document.querySelector('[data-testid="ost-persist-uptime"]')?.textContent?.trim(),
      hasPrivateServerWord: (document.body.innerText || '').includes('私服'),
    }));
    console.log(
      '[verify:site] After /characters -> /coop navigation:',
      JSON.stringify({ beforeNavUptime, ...afterCoopNav }),
    );
    if (afterCoopNav.world !== 'nocturnal') errors.push(`/coop world expected nocturnal, got ${afterCoopNav.world}`);
    if (afterCoopNav.layout !== 'utility') errors.push(`/coop layout expected utility, got ${afterCoopNav.layout}`);
    if (!afterCoopNav.sameIframeNode) errors.push('OST Spotify iframe did NOT persist across /characters -> /coop!');
    if (afterCoopNav.hasPrivateServerWord) errors.push('Found sensitive term "私服" on /coop!');

    if (firstPartyErrors.length > 0) {
      errors.push(...firstPartyErrors);
    }
    await context.close();

    // 4. 375px Mobile Viewport overflow & zero broken images across ALL 6 routes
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
  console.log('[verify:site] PASS — All Wave 2 desktop, Character Stage, OST sync/persist, /coop, and 375px mobile checks passed.');
}

main();
