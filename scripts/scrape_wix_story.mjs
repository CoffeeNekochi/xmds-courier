import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const RAW_DIR = resolve(ROOT, 'local_workspace/wix_rescue/raw');
const OUT_MD_DIR = resolve(ROOT, 'src/content/rescued');
const OUT_INDEX_PATH = resolve(ROOT, 'src/data/rescued-index.json');

const TARGET_PAGES = [
  {
    slug: 'story',
    title: '主線劇情整理',
    category: 'story',
    targetRoute: '/story',
    url: 'https://xmdstaiwan.wixsite.com/xmdstaiwan/story',
  },
  {
    slug: 'guide-beginner',
    title: '新手教學',
    category: 'guide',
    targetRoute: '/guide/beginner',
    url: 'https://xmdstaiwan.wixsite.com/xmdstaiwan/blank',
  },
  {
    slug: 'guide-skills',
    title: '技能系統介紹',
    category: 'guide',
    targetRoute: '/guide/skills',
    url: 'https://xmdstaiwan.wixsite.com/xmdstaiwan/blank-4',
  },
  {
    slug: 'guide-artifacts',
    title: '神器聖物',
    category: 'guide',
    targetRoute: '/guide/artifacts',
    url: 'https://xmdstaiwan.wixsite.com/xmdstaiwan/af',
  },
  {
    slug: 'guide-tamashii',
    title: '魂體攻略秘籍',
    category: 'guide',
    targetRoute: '/guide/tamashii',
    url: 'https://xmdstaiwan.wixsite.com/xmdstaiwan/blank-2',
  },
  {
    slug: 'story-animation',
    title: '遊戲動畫化專區（含製作總監的信）',
    category: 'story',
    targetRoute: '/story/animation',
    url: 'https://xmdstaiwan.wixsite.com/xmdstaiwan/animation',
  },
  {
    slug: 'story-sidestory',
    title: 'Side Story 與降臨・轉生劇情索引',
    category: 'story',
    targetRoute: '/story',
    url: 'https://xmdstaiwan.wixsite.com/xmdstaiwan/sidestory',
  },
  {
    slug: 'story-chapter4',
    title: '第 4 章劇情整理',
    category: 'story',
    targetRoute: '/story',
    url: 'https://xmdstaiwan.wixsite.com/xmdstaiwan/chapter4',
  },
  {
    slug: 'animation-vol-01',
    title: '動畫の信 vol.1',
    category: 'animation-letter',
    targetRoute: '/story/animation',
    url: 'https://xmdstaiwan.wixsite.com/xmdstaiwan/post/%E3%80%90%E5%8B%95%E7%95%AB%E3%81%AE%E4%BF%A1-vol-1%E3%80%91',
  },
  {
    slug: 'animation-vol-02',
    title: '動畫の信 vol.2',
    category: 'animation-letter',
    targetRoute: '/story/animation',
    url: 'https://xmdstaiwan.wixsite.com/xmdstaiwan/post/%E3%80%90%E5%8B%95%E7%95%AB%E3%81%AE%E4%BF%A1-vol-2%E3%80%91',
  },
  {
    slug: 'animation-vol-03',
    title: '動畫の信 vol.3',
    category: 'animation-letter',
    targetRoute: '/story/animation',
    url: 'https://xmdstaiwan.wixsite.com/xmdstaiwan/post/%E3%80%90%E5%8B%95%E7%95%AB%E3%81%AE%E4%BF%A1-vol-3%E3%80%91',
  },
  {
    slug: 'animation-vol-04',
    title: '動畫の信 vol.4',
    category: 'animation-letter',
    targetRoute: '/story/animation',
    url: 'https://xmdstaiwan.wixsite.com/xmdstaiwan/post/%E3%80%90%E5%8B%95%E7%95%AB%E3%81%AE%E4%BF%A1-vol-4%E3%80%91',
  },
  {
    slug: 'animation-vol-05',
    title: '動畫の信 vol.5',
    category: 'animation-letter',
    targetRoute: '/story/animation',
    url: 'https://xmdstaiwan.wixsite.com/xmdstaiwan/post/%E3%80%90%E5%8B%95%E7%95%AB%E3%81%AE%E4%BF%A1-vol-5%E3%80%91',
  },
  {
    slug: 'animation-vol-06',
    title: '動畫の信 vol.6',
    category: 'animation-letter',
    targetRoute: '/story/animation',
    url: 'https://xmdstaiwan.wixsite.com/xmdstaiwan/post/%E3%80%90%E5%8B%95%E7%95%AB%E3%81%AE%E4%BF%A1-vol-5%E3%80%91-1',
  },
  {
    slug: 'animation-vol-07',
    title: '動畫の信 vol.7',
    category: 'animation-letter',
    targetRoute: '/story/animation',
    url: 'https://xmdstaiwan.wixsite.com/xmdstaiwan/post/animation-vol-7',
  },
  {
    slug: 'animation-vol-08',
    title: '動畫の信 vol.8',
    category: 'animation-letter',
    targetRoute: '/story/animation',
    url: 'https://xmdstaiwan.wixsite.com/xmdstaiwan/post/animation-vol-8',
  },
  {
    slug: 'animation-vol-09',
    title: '動畫の信 vol.9',
    category: 'animation-letter',
    targetRoute: '/story/animation',
    url: 'https://xmdstaiwan.wixsite.com/xmdstaiwan/post/animation-vol-9',
  },
  {
    slug: 'animation-vol-10',
    title: '動畫の信 vol.10',
    category: 'animation-letter',
    targetRoute: '/story/animation',
    url: 'https://xmdstaiwan.wixsite.com/xmdstaiwan/post/animation-vol-10',
  },
  {
    slug: 'animation-vol-11',
    title: '動畫の信 vol.11',
    category: 'animation-letter',
    targetRoute: '/story/animation',
    url: 'https://xmdstaiwan.wixsite.com/xmdstaiwan/post/animation-vol-11',
  },
  {
    slug: 'animation-vol-12',
    title: '動畫の信 vol.12',
    category: 'animation-letter',
    targetRoute: '/story/animation',
    url: 'https://xmdstaiwan.wixsite.com/xmdstaiwan/post/animation-vol-12',
  },
];

/** @param {string} value */
function escapeYaml(value) {
  return JSON.stringify(value ?? '');
}

/**
 * @param {import('playwright').Page} page
 * @param {{ slug: string; title: string; category: string; targetRoute: string; url: string }} target
 */
async function scrapeOne(page, target) {
  console.log(`[rescue:wix] Fetching ${target.slug}: ${target.url}`);
  await page.goto(target.url, { waitUntil: 'domcontentloaded', timeout: 45000 });
  await page
    .waitForSelector('#PAGES_CONTAINER, main, [data-testid="richTextElement"]', { timeout: 20000 })
    .catch(() => {});
  await page.waitForTimeout(3500);

  // Scroll incrementally to trigger Wix lazy-loaded sections
  await page.evaluate(async () => {
    const step = 600;
    let y = 0;
    const maxY = Math.max(document.body.scrollHeight, 12000);
    while (y < document.body.scrollHeight && y < maxY) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 180));
      y += step;
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(1200);

  // Click any "Read more" / "顯示更多" / accordion toggle buttons that do not navigate away
  await page.evaluate(async () => {
    const candidates = Array.from(document.querySelectorAll('button, [role="button"]'));
    for (const el of candidates) {
      const txt = (el.textContent || '').trim();
      if (/^(閱讀更多|顯示更多|展開|read more|show more|more)$/i.test(txt)) {
        try {
          /** @type {HTMLElement} */ (el).click();
          await new Promise((r) => setTimeout(r, 120));
        } catch {
          // ignore
        }
      }
    }
  });
  await page.waitForTimeout(800);

  const extracted = await page.evaluate(() => {
    const pageTitle = document.title || '';
    const mainRoot =
      document.querySelector('#PAGES_CONTAINER') ||
      document.querySelector('main') ||
      document.body;

    // Collect meaningful blocks inside Wix page container (skip header/footer)
    /** @type {Array<{ tag: string; text: string }>} */
    const blocks = [];
    const seen = new Set();

    const walker = document.createTreeWalker(mainRoot, NodeFilter.SHOW_ELEMENT);
    let node = walker.nextNode();
    while (node) {
      const el = /** @type {HTMLElement} */ (node);
      const tag = el.tagName.toLowerCase();
      if (['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'li', 'blockquote'].includes(tag)) {
        // Avoid duplicating parent blocks that contain nested p/h tags
        const hasBlockChild = el.querySelector('h1,h2,h3,h4,h5,h6,p,li,blockquote');
        if (!hasBlockChild) {
          const text = (el.innerText || '')
            .replace(/\u00a0/g, ' ')
            .replace(/[ \t]+\n/g, '\n')
            .replace(/\n{3,}/g, '\n\n')
            .trim();
          if (text.length > 0) {
            const key = `${tag}::${text}`;
            if (!seen.has(key)) {
              seen.add(key);
              blocks.push({ tag, text });
            }
          }
        }
      }
      node = walker.nextNode();
    }

    // Fallback to raw main innerText if structured blocks are sparse
    const fallbackText = (mainRoot.innerText || '')
      .replace(/\u00a0/g, ' ')
      .replace(/\n{3,}/g, '\n\n')
      .trim();

    // Discover all links (both internal Wix subpages and external text/video references)
    /** @type {Array<{ text: string; href: string; internal: boolean }>} */
    const links = [];
    const linkSeen = new Set();
    for (const a of Array.from(mainRoot.querySelectorAll('a[href]'))) {
      const href = (a.getAttribute('href') || '').trim();
      if (!href || href.startsWith('javascript:') || href.startsWith('mailto:')) continue;
      const text = (a.textContent || '').replace(/\s+/g, ' ').trim();
      const cleanHref = href.split('#')[0];
      if (!linkSeen.has(cleanHref)) {
        linkSeen.add(cleanHref);
        links.push({
          text,
          href: cleanHref,
          internal: cleanHref.includes('xmdstaiwan.wixsite.com/xmdstaiwan'),
        });
      }
    }

    return {
      pageTitle,
      finalUrl: window.location.href,
      blocks,
      fallbackText,
      internalLinks: links.filter((l) => l.internal),
      externalLinks: links.filter((l) => !l.internal),
    };
  });

  return {
    ...target,
    scrapedAt: new Date().toISOString(),
    ...extracted,
  };
}

/** @param {Awaited<ReturnType<typeof scrapeOne>>} record */
function formatMarkdown(record) {
  const lines = [
    '---',
    `slug: ${escapeYaml(record.slug)}`,
    `title: ${escapeYaml(record.title)}`,
    `wixTitle: ${escapeYaml(record.pageTitle)}`,
    `category: ${escapeYaml(record.category)}`,
    `targetRoute: ${escapeYaml(record.targetRoute)}`,
    `sourceUrl: ${escapeYaml(record.finalUrl)}`,
    `scrapedAt: ${escapeYaml(record.scrapedAt)}`,
    `blockCount: ${record.blocks.length}`,
    '---',
    '',
    `# ${record.title}`,
    '',
    `> 搶救來源：${record.finalUrl}`,
    '',
  ];

  if (record.blocks.length > 0) {
    for (const b of record.blocks) {
      if (b.tag === 'h1' || b.tag === 'h2') {
        lines.push(`## ${b.text}`, '');
      } else if (b.tag === 'h3' || b.tag === 'h4') {
        lines.push(`### ${b.text}`, '');
      } else if (b.tag === 'h5' || b.tag === 'h6') {
        lines.push(`#### ${b.text}`, '');
      } else if (b.tag === 'li') {
        lines.push(`- ${b.text}`);
      } else if (b.tag === 'blockquote') {
        lines.push(`> ${b.text.replace(/\n/g, '\n> ')}`, '');
      } else {
        lines.push(b.text, '');
      }
    }
  } else if (record.fallbackText) {
    lines.push(record.fallbackText, '');
  } else {
    lines.push('_（此頁面未能擷取到可見文字內容，需人工檢視原始抓取結果。）_', '');
  }

  return `${lines.join('\n').replace(/\n{3,}/g, '\n\n').trim()}\n`;
}

async function main() {
  mkdirSync(RAW_DIR, { recursive: true });
  mkdirSync(OUT_MD_DIR, { recursive: true });
  mkdirSync(dirname(OUT_INDEX_PATH), { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    locale: 'zh-TW',
    userAgent:
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Safari/537.36',
  });
  const indexEntries = new Array(TARGET_PAGES.length);
  let failureCount = 0;
  let cursor = 0;
  const CONCURRENCY = 3;

  async function worker() {
    const page = await context.newPage();
    try {
      while (cursor < TARGET_PAGES.length) {
        const idx = cursor++;
        const target = TARGET_PAGES[idx];
        try {
          const record = await scrapeOne(page, target);
          writeFileSync(
            resolve(RAW_DIR, `${target.slug}.json`),
            `${JSON.stringify(record, null, 2)}\n`,
            'utf8',
          );

          const md = formatMarkdown(record);
          writeFileSync(resolve(OUT_MD_DIR, `${target.slug}.md`), md, 'utf8');

          const charCount =
            record.blocks.reduce((sum, b) => sum + b.text.length, 0) || record.fallbackText.length;
          console.log(
            `[rescue:wix] OK   ${target.slug} — ${record.blocks.length} blocks, ${charCount} chars, ${record.internalLinks.length} internal / ${record.externalLinks.length} external links`,
          );

          indexEntries[idx] = {
            slug: record.slug,
            title: record.title,
            wixTitle: record.pageTitle,
            category: record.category,
            targetRoute: record.targetRoute,
            sourceUrl: record.finalUrl,
            scrapedAt: record.scrapedAt,
            blockCount: record.blocks.length,
            charCount,
            internalLinks: record.internalLinks,
            externalLinks: record.externalLinks,
          };
        } catch (err) {
          failureCount += 1;
          console.error(`[rescue:wix] FAIL ${target.slug}: ${String(err)}`);
          indexEntries[idx] = {
            slug: target.slug,
            title: target.title,
            category: target.category,
            targetRoute: target.targetRoute,
            sourceUrl: target.url,
            error: String(err),
          };
        }
      }
    } finally {
      await page.close();
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
  await browser.close();

  writeFileSync(
    OUT_INDEX_PATH,
    `${JSON.stringify(
      {
        schemaVersion: '1.0.0',
        generatedBy: 'scripts/scrape_wix_story.mjs',
        scrapedAt: new Date().toISOString(),
        pages: indexEntries,
      },
      null,
      2,
    )}\n`,
    'utf8',
  );

  console.log(
    `[rescue:wix] Done — ${TARGET_PAGES.length - failureCount}/${TARGET_PAGES.length} pages rescued. Markdown saved to src/content/rescued/.`,
  );
  if (failureCount > 0) {
    process.exitCode = 1;
  }
}

main();
