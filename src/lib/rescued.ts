import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import rescuedIndex from '@/data/rescued-index.json';

export interface RescuedDoc {
  slug: string;
  title: string;
  wixTitle: string;
  sourceUrl: string;
  category: string;
  paragraphs: Array<{ type: 'h2' | 'h3' | 'p' | 'li'; text: string }>;
  externalLinks: Array<{ text: string; href: string }>;
}

const WIX_NOISE_LINES = new Set([
  'All Posts',
  '活動',
  '排位賽',
  'RAID',
  '異動',
  '製作者の信',
  'TV动画',
  'TV動畫',
  '降臨',
  'Afterlost',
  '最近貼文',
  '查看全部',
  'Recent Posts',
  'See All',
]);

/**
 * Load a rescued Wix Markdown file at Astro build time and clean Wix blog chrome noise.
 */
export function loadRescuedDoc(slug: string): RescuedDoc {
  const filePath = resolve(process.cwd(), 'src/content/rescued', `${slug}.md`);
  const raw = readFileSync(filePath, 'utf8');

  // Strip YAML frontmatter
  const body = raw.replace(/^---[\s\S]*?---\s*/, '');
  const meta = rescuedIndex.pages.find((p) => p.slug === slug);

  const paragraphs: Array<{ type: 'h2' | 'h3' | 'p' | 'li'; text: string }> = [];
  for (const rawLine of body.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('# ') || line.startsWith('> 搶救來源：')) continue;

    if (line.startsWith('- ')) {
      const text = line.slice(2).trim();
      if (!text || WIX_NOISE_LINES.has(text)) continue;
      // Stop once we hit Wix's "Recent Posts" footer block on blog posts
      if (/^【動畫の信\s*vol\.\d+】$/.test(text)) continue;
      paragraphs.push({ type: 'li', text });
    } else if (line.startsWith('## ')) {
      const text = line.slice(3).trim();
      if (text && !WIX_NOISE_LINES.has(text)) {
        paragraphs.push({ type: 'h2', text });
      }
    } else if (line.startsWith('### ') || line.startsWith('#### ')) {
      const text = line.replace(/^#{3,4}\s+/, '').trim();
      if (text && !WIX_NOISE_LINES.has(text)) {
        paragraphs.push({ type: 'h3', text });
      }
    } else {
      if (WIX_NOISE_LINES.has(line)) continue;
      // Stop if Wix footer counters appear ("123 0", "Write a comment", etc.)
      if (/^\d+\s+\d+$/.test(line) || /^(Comments|留言|Log in to leave a comment)/i.test(line)) {
        break;
      }
      paragraphs.push({ type: 'p', text: line });
    }
  }

  return {
    slug,
    title: meta?.title ?? slug,
    wixTitle: meta?.wixTitle ?? '',
    sourceUrl: meta?.sourceUrl ?? '',
    category: meta?.category ?? '',
    paragraphs,
    externalLinks: (meta?.externalLinks ?? []).map((l) => ({
      text: l.text || l.href,
      href: l.href,
    })),
  };
}

export function loadAnimationLetters(): RescuedDoc[] {
  const slugs = Array.from({ length: 12 }, (_, i) => `animation-vol-${String(i + 1).padStart(2, '0')}`);
  return slugs.map((slug) => loadRescuedDoc(slug));
}
