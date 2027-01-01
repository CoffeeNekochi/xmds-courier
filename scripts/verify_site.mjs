import { chromium } from 'playwright';

const BASE_URL = process.env.VERIFY_BASE_URL || 'http://127.0.0.1:4321';
const ROUTES = [
  { path: '/', expectedWorld: 'memorial', expectedLayout: 'showcase' },
  { path: '/characters', expectedWorld: 'memorial', expectedLayout: 'showcase' },
  { path: '/story', expectedWorld: 'memorial', expectedLayout: 'showcase' },
  { path: '/story/animation', expectedWorld: 'memorial', expectedLayout: 'showcase' },
  { path: '/units', expectedWorld: 'nocturnal', expectedLayout: 'utility' },
  { path: '/guide', expectedWorld: 'nocturnal', expectedLayout: 'utility' },
  { path: '/coop', expectedWorld: 'nocturnal', expectedLayout: 'utility' },
];

async function main() {
  const browser = await chromium.launch({ headless: true });
  const errors = [];

  try {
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

    // 1. Homepage check
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
    const homeCheck = await page.evaluate(() => {
      const headerRect = document.querySelector('header')?.getBoundingClientRect();
      const navLinkStyle = document.querySelector('header nav a')
        ? getComputedStyle(document.querySelector('header nav a'))
        : null;
      const coopLinkStyle = document.querySelector('[data-testid="nav-coop-link"]')
        ? getComputedStyle(document.querySelector('[data-testid="nav-coop-link"]'))
        : null;
      const brandStyle = document.querySelector('header a span:last-child')
        ? getComputedStyle(document.querySelector('header a span:last-child'))
        : null;
      return {
        world: document.documentElement.dataset.world,
        bg: getComputedStyle(document.body).backgroundColor,
        colorSchemeMeta: document.querySelector('meta[name="color-scheme"]')?.getAttribute('content'),
        hasDarkreaderLock: Boolean(document.querySelector('meta[name="darkreader-lock"]')),
        headerHeight: headerRect ? Math.round(headerRect.height) : 0,
        brandFontSize: brandStyle?.fontSize ?? '',
        navFontSize: navLinkStyle?.fontSize ?? '',
        coopFontSize: coopLinkStyle?.fontSize ?? '',
        navLinks: Array.from(document.querySelectorAll('header nav a')).map((a) =>
          (a.textContent || '').trim(),
        ),
        coopLinkText: (
          document.querySelector('[data-testid="nav-coop-link"]')?.textContent || ''
        ).trim(),
        hasDiamondRail: Boolean(document.querySelector('[data-testid="homepage-diamond-rail"]')),
        brokenImgs: Array.from(document.querySelectorAll('img')).filter(
          (img) => !img.complete || img.naturalWidth === 0,
        ).length,
        hasLegacyFooter: (document.querySelector('footer')?.textContent || '').includes(
          '原・消滅都市小粉絲',
        ),
        hasPrivateServerWord: (document.body.innerText || '').includes('私服'),
      };
    });
    console.log('[verify:site] Home check:', JSON.stringify(homeCheck));
    if (homeCheck.headerHeight < 76) errors.push(`Header height on desktop expected >=76px, got ${homeCheck.headerHeight}px`);
    if (homeCheck.navFontSize !== '16px') errors.push(`Nav font-size on desktop/2K expected 16px, got ${homeCheck.navFontSize}`);
    if (homeCheck.coopFontSize !== '16px') errors.push(`Coop nav font-size on desktop/2K expected 16px, got ${homeCheck.coopFontSize}`);
    if (homeCheck.world !== 'memorial') errors.push(`Home world expected memorial, got ${homeCheck.world}`);
    if (homeCheck.bg !== 'rgb(255, 255, 255)') errors.push(`Home bg expected white, got ${homeCheck.bg}`);
    if (homeCheck.colorSchemeMeta !== 'only light') errors.push('Home missing color-scheme only light');
    if (!homeCheck.hasDarkreaderLock) errors.push('Home missing darkreader-lock');
    if (!homeCheck.hasDiamondRail) errors.push('Home missing diamond rail');
    if (homeCheck.coopLinkText !== '協力回歸') errors.push(`Expected 協力回歸 nav, got ${homeCheck.coopLinkText}`);
    if (homeCheck.hasPrivateServerWord) errors.push('Found sensitive word 私服 on /');
    if (homeCheck.brokenImgs > 0) errors.push(`Broken images on /: ${homeCheck.brokenImgs}`);
    if (!homeCheck.hasLegacyFooter) errors.push('Footer missing 原・消滅都市小粉絲');

    // 2. /characters: Faction filter, CV badge, Next/ArrowRight/Thumb, OST trigger
    await page.click('header nav a[href="/characters"]');
    await page.waitForURL('**/characters', { timeout: 10000 });
    await page.waitForSelector('[data-testid="character-active-name"]', { timeout: 5000 });

    const char0 = (await page.textContent('[data-testid="character-active-name"]'))?.trim();
    const cv0 = (await page.textContent('[data-testid="character-active-cv"]'))?.trim();
    await page.click('[data-testid="character-next-btn"]');
    await page.waitForTimeout(350);
    const char1 = (await page.textContent('[data-testid="character-active-name"]'))?.trim();
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(350);
    const char2 = (await page.textContent('[data-testid="character-active-name"]'))?.trim();

    await page.click('[data-testid="faction-tab-tamashii"]');
    await page.waitForTimeout(350);
    const charTamashii = (await page.textContent('[data-testid="character-active-name"]'))?.trim();
    const cvTamashii = (await page.textContent('[data-testid="character-active-cv"]'))?.trim();

    console.log(
      '[verify:site] Character stage:',
      JSON.stringify({ char0, cv0, char1, char2, charTamashii, cvTamashii }),
    );
    if (char0 !== '拓也' || cv0 !== 'CV：杉田智和' || char1 !== '小雪' || char2 !== '蒼真' || charTamashii !== '明') {
      errors.push(
        `Character stage mismatch: ${JSON.stringify({ char0, cv0, char1, char2, charTamashii })}`,
      );
    }

    // Trigger OST from Character Stage & mark DOM node ref
    await page.click('[data-testid="character-ost-trigger"]');
    await page.waitForSelector('iframe[src*="open.spotify.com/embed/album/"]', { timeout: 5000 });
    await page.evaluate(() => {
      // @ts-ignore
      window.__ostIframeRef = document.querySelector('iframe[src*="open.spotify.com/embed"]');
    });
    await page.click('[data-testid="ost-toggle-btn"]'); // collapse while keeping mounted
    await page.waitForTimeout(200);

    // 3. Navigate to /story (memorial) -> test Spoiler Guard + /story/animation (12 letters)
    await page.click('header nav a[href="/story"]');
    await page.waitForURL('**/story', { timeout: 10000 });
    await page.waitForSelector('[data-testid="story-timeline"]', { timeout: 5000 });

    // Set spoiler level to 1, expand arc-ch3, verify spoiler overlay appears then unlock
    await page.click('[data-testid="spoiler-level-1"]');
    await page.click('[data-testid="story-arc-arc-ch3"] button:has-text("展開")');
    await page.waitForSelector('[data-testid="spoiler-overlay-arc-ch3"]', { timeout: 3000 });
    await page.click('[data-testid="spoiler-unlock-arc-ch3"]');
    const overlayGone = (await page.locator('[data-testid="spoiler-overlay-arc-ch3"]').count()) === 0;
    console.log('[verify:site] Story spoiler guard unlock:', overlayGone);
    if (!overlayGone) errors.push('Story spoiler guard failed to unlock arc-ch3');

    // Navigate to /story/animation & verify 12 letters
    await page.click('[data-testid="story-animation-portal"]');
    await page.waitForURL('**/story/animation', { timeout: 10000 });
    await page.waitForSelector('[data-testid="letter-tab-12"]', { timeout: 5000 });
    await page.click('[data-testid="letter-tab-12"]');
    const vol12Title = (await page.textContent('[data-testid="active-letter-article"] h2'))?.trim();
    console.log('[verify:site] Animation vol.12 title:', vol12Title);
    if (!vol12Title?.includes('vol.12')) errors.push(`Expected vol.12 letter, got ${vol12Title}`);

    // 4. Navigate to /guide (nocturnal) & verify OST iframe STILL persisted + Checklist + JP UI + 4 rescued guides
    await page.click('header nav a[href="/guide"]');
    await page.waitForURL('**/guide', { timeout: 10000 });
    await page.waitForSelector('[data-testid="guide-workspace"]', { timeout: 5000 });

    const persistedAcrossFourRoutes = await page.evaluate(
      // @ts-ignore
      () => document.querySelector('iframe[src*="open.spotify.com/embed"]') === window.__ostIframeRef,
    );
    if (!persistedAcrossFourRoutes) {
      errors.push('OST Spotify iframe did NOT persist across /characters -> /story -> /story/animation -> /guide!');
    }

    await page.click('[data-testid="checklist-item-c1"]');
    await page.click('[data-testid="checklist-item-c2"]');
    const progressBeforeReload = (await page.textContent('[data-testid="checklist-progress"]'))?.trim();
    await page.click('[data-testid="guide-tab-jp-ui"]');
    await page.waitForSelector('[data-testid="jp-ui-panel"]', { timeout: 3000 });
    await page.click('[data-testid="guide-tab-archive"]');
    await page.waitForSelector('[data-testid="rescued-guide-btn-guide-skills"]', { timeout: 3000 });
    await page.click('[data-testid="rescued-guide-btn-guide-skills"]');
    const skillsHeading = (
      await page.textContent('[data-testid="rescued-guides-panel"] article h2')
    )?.trim();

    await page.reload({ waitUntil: 'networkidle' });
    const progressAfterReload = (await page.textContent('[data-testid="checklist-progress"]'))?.trim();
    console.log(
      '[verify:site] Guide check:',
      JSON.stringify({ persistedAcrossFourRoutes, progressBeforeReload, progressAfterReload, skillsHeading }),
    );
    if (progressBeforeReload !== '2 / 8（25%）' || progressAfterReload !== '2 / 8（25%）') {
      errors.push(`Checklist persistence failed: ${progressBeforeReload} -> ${progressAfterReload}`);
    }
    if (skillsHeading !== '技能系統介紹') {
      errors.push(`Expected rescued guide 技能系統介紹, got ${skillsHeading}`);
    }

    if (firstPartyErrors.length > 0) errors.push(...firstPartyErrors);
    await context.close();

    // 5. 375px Mobile Viewport zero-overflow & zero broken images across ALL 7 routes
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
        hasPrivateServerWord: (document.body.innerText || '').includes('私服'),
      }));
      console.log(`[verify:site] Mobile 375px ${route.path}:`, JSON.stringify(m));
      if (m.world !== route.expectedWorld) errors.push(`Mobile ${route.path} world mismatch: ${m.world}`);
      if (m.layout !== route.expectedLayout) errors.push(`Mobile ${route.path} layout mismatch: ${m.layout}`);
      if (m.scrollWidth > m.innerWidth) {
        errors.push(`Mobile ${route.path} overflow: ${m.scrollWidth} > ${m.innerWidth}`);
      }
      if (m.brokenImgs > 0) errors.push(`Mobile ${route.path} brokenImgs: ${m.brokenImgs}`);
      if (m.hasPrivateServerWord) errors.push(`Mobile ${route.path} contains sensitive word 私服`);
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
  console.log('[verify:site] PASS — All 7 routes, Character Stage, Story Spoiler Guard, 12 Animation Letters, Guide Checklist/Archives, OST persist, and 375px mobile checks passed.');
}

main();
