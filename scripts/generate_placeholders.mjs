import { mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { AssetsManifestSchema, SLOT_SPECS } from '../src/schemas/asset-manifest.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const PLACEHOLDERS_DIR = resolve(ROOT, 'public/placeholders');
const MANIFEST_PATH = resolve(ROOT, 'src/data/assets-manifest.json');

/** @param {keyof typeof SLOT_SPECS} slot */
function buildPlaceholderSvg(slot) {
  const { width, height, ratio, label } = SLOT_SPECS[slot];
  const accentMap = {
    showcase_full: {
      primary: '#38bdf8',
      glyph: `<g opacity="0.22" fill="none" stroke="#38bdf8" stroke-width="4">
        <circle cx="${width / 2}" cy="${Math.round(height * 0.28)}" r="${Math.round(width * 0.14)}" />
        <path d="M ${Math.round(width * 0.24)} ${Math.round(height * 0.86)} C ${Math.round(width * 0.28)} ${Math.round(height * 0.5)} ${Math.round(width * 0.72)} ${Math.round(height * 0.5)} ${Math.round(width * 0.76)} ${Math.round(height * 0.86)}" />
      </g>`,
    },
    dialog_avatar: {
      primary: '#f472b6',
      glyph: `<g opacity="0.28" fill="none" stroke="#f472b6" stroke-width="3">
        <circle cx="${width / 2}" cy="${Math.round(height * 0.38)}" r="${Math.round(width * 0.18)}" />
        <path d="M ${Math.round(width * 0.2)} ${Math.round(height * 0.88)} C ${Math.round(width * 0.26)} ${Math.round(height * 0.6)} ${Math.round(width * 0.74)} ${Math.round(height * 0.6)} ${Math.round(width * 0.8)} ${Math.round(height * 0.88)}" />
      </g>`,
    },
    unit_icon: {
      primary: '#34d399',
      glyph: `<g opacity="0.32" fill="none" stroke="#34d399" stroke-width="2.5">
        <polygon points="${width / 2},22 ${width - 22},${height / 2} ${width / 2},${height - 22} 22,${height / 2}" />
      </g>`,
    },
    story_banner: {
      primary: '#818cf8',
      glyph: `<g opacity="0.2" fill="none" stroke="#818cf8" stroke-width="3">
        <line x1="0" y1="${Math.round(height * 0.68)}" x2="${width}" y2="${Math.round(height * 0.68)}" />
        <polyline points="120,612 240,390 360,390 420,612 520,280 680,280 730,612 940,340 1120,340 1190,612 1320,440 1480,440 1540,612" />
      </g>`,
    },
  };

  const theme = accentMap[slot];
  const titleSize = Math.max(12, Math.round(Math.min(width, height) * 0.08));
  const subSize = Math.max(10, Math.round(titleSize * 0.56));
  const pad = Math.max(8, Math.round(Math.min(width, height) * 0.04));

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${label} placeholder (${width}x${height})">
  <defs>
    <linearGradient id="bg-${slot}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0b1222" />
      <stop offset="55%" stop-color="#111b33" />
      <stop offset="100%" stop-color="#090f1d" />
    </linearGradient>
    <pattern id="grid-${slot}" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M 32 0 L 0 0 0 32" fill="none" stroke="${theme.primary}" stroke-opacity="0.08" stroke-width="1" />
    </pattern>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#bg-${slot})" />
  <rect width="${width}" height="${height}" fill="url(#grid-${slot})" />
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" fill="none" stroke="${theme.primary}" stroke-opacity="0.45" stroke-width="2" stroke-dasharray="10 6" rx="0" />
  ${theme.glyph}
  <g font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" text-anchor="middle">
    <text x="${width / 2}" y="${height / 2 - subSize * 0.4}" fill="#e2e8f0" font-size="${titleSize}" font-weight="700" letter-spacing="1">${slot}</text>
    <text x="${width / 2}" y="${height / 2 + subSize * 1.15}" fill="${theme.primary}" font-size="${subSize}">${width}×${height} (${ratio})</text>
    <text x="${width / 2}" y="${height / 2 + subSize * 2.55}" fill="#94a3b8" font-size="${Math.max(9, Math.round(subSize * 0.85))}">XMDS-COURIER PLACEHOLDER</text>
  </g>
</svg>
`;
}

const CORE_CHARACTER_SLUGS = [
  { slug: 'takuya', name: '拓也', role: '專業運輸員' },
  { slug: 'yuki', name: '小雪', role: '唯一生還的少女' },
  { slug: 'soma', name: '蒼真', role: '小雪的弟弟' },
  { slug: 'geek', name: '極客', role: '天才駭客' },
  { slug: 'researcher', name: '調查員', role: '情資與事件追蹤者' },
  { slug: 'taiyo', name: '太陽', role: '失落世界的關鍵少年' },
  { slug: 'kikyo', name: '桔梗', role: '神祕組織關係人' },
  { slug: 'suzuna', name: '菘', role: '特務與戰場支援者' },
  { slug: 'chief', name: '主任', role: '機關高層指揮者' },
  { slug: 'mystery_k', name: '謎之男', role: '窺視消滅真相的幕後者' },
  { slug: 'sora', name: '小空', role: 'Afterlost 平行線少女' },
  { slug: 'akira', name: '明', role: '代表火屬性念靈' },
  { slug: 'yoshiaki', name: '義明', role: '背負過往的念靈' },
  { slug: 'mirai', name: '未來', role: '懷抱思念的念靈' },
  { slug: 'tsubasa', name: '翼', role: '怪盜團團長' },
  { slug: 'rena', name: '蕾娜', role: 'SPR5 偶像陣營成員' },
];

const DIALOG_AVATAR_SLUGS = [
  { slug: 'takuya', name: '拓也' },
  { slug: 'yuki', name: '小雪' },
  { slug: 'geek', name: '極客' },
  { slug: 'soma', name: '蒼真' },
  { slug: 'taiyo', name: '太陽' },
  { slug: 'researcher', name: '調查員' },
];

const SEED_ASSETS = [
  {
    id: 'hero.midnight_city',
    slot: 'story_banner',
    status: 'placeholder',
    src: '/placeholders/story_banner.svg',
    alt: '消滅都市｜深夜運輸屋 主視覺佔位圖',
    width: SLOT_SPECS.story_banner.width,
    height: SLOT_SPECS.story_banner.height,
    focalPoint: { x: 50, y: 50 },
    label: '首頁大廳 16:9 主視覺',
  },
  {
    id: 'story.diagonal_banner',
    slot: 'story_banner',
    status: 'placeholder',
    src: '/placeholders/story_banner.svg',
    alt: '消滅都市 斜切回憶廊過場劇照佔位圖',
    width: SLOT_SPECS.story_banner.width,
    height: SLOT_SPECS.story_banner.height,
    focalPoint: { x: 50, y: 45 },
    label: '首頁斜切暗色過場劇照槽位',
  },
  {
    id: 'story.animation_banner',
    slot: 'story_banner',
    status: 'placeholder',
    src: '/placeholders/story_banner.svg',
    alt: 'TV 動畫《消滅都市》紀念專區主視覺佔位圖',
    width: SLOT_SPECS.story_banner.width,
    height: SLOT_SPECS.story_banner.height,
    focalPoint: { x: 50, y: 45 },
    label: '動畫專區與製作總監的信主視覺槽位',
  },
  ...CORE_CHARACTER_SLUGS.flatMap((ch) => [
    {
      id: `char.${ch.slug}.full`,
      slot: 'showcase_full',
      status: 'placeholder',
      src: '/placeholders/showcase_full.svg',
      alt: `${ch.name}（${ch.role}）直式去背立繪佔位圖`,
      width: SLOT_SPECS.showcase_full.width,
      height: SLOT_SPECS.showcase_full.height,
      focalPoint: { x: 50, y: 24 },
      label: `${ch.name} 角色舞台直式立繪槽位`,
    },
    {
      id: `char.${ch.slug}.icon`,
      slot: 'unit_icon',
      status: 'placeholder',
      src: '/placeholders/unit_icon.svg',
      alt: `${ch.name}（${ch.role}）底部輪播頭像佔位圖`,
      width: SLOT_SPECS.unit_icon.width,
      height: SLOT_SPECS.unit_icon.height,
      focalPoint: { x: 50, y: 35 },
      label: `${ch.name} 底部輪播 1:1 頭像槽位`,
    },
  ]),
  ...DIALOG_AVATAR_SLUGS.map((ch) => ({
    id: `char.${ch.slug}.avatar`,
    slot: 'dialog_avatar',
    status: 'placeholder',
    src: '/placeholders/dialog_avatar.svg',
    alt: `${ch.name} 劇情對話頭像佔位圖`,
    width: SLOT_SPECS.dialog_avatar.width,
    height: SLOT_SPECS.dialog_avatar.height,
    focalPoint: { x: 50, y: 40 },
    label: `${ch.name} 劇情對話卡片頭像槽位`,
  })),
  {
    id: 'unit.sample_001.icon',
    slot: 'unit_icon',
    status: 'placeholder',
    src: '/placeholders/unit_icon.svg',
    alt: '念靈圖鑑範例縮圖佔位圖',
    width: SLOT_SPECS.unit_icon.width,
    height: SLOT_SPECS.unit_icon.height,
    focalPoint: { x: 50, y: 50 },
    label: '圖鑑網格／輪播頭像槽位',
  },
];

function main() {
  mkdirSync(PLACEHOLDERS_DIR, { recursive: true });
  mkdirSync(dirname(MANIFEST_PATH), { recursive: true });

  for (const slot of Object.keys(SLOT_SPECS)) {
    const svgPath = resolve(PLACEHOLDERS_DIR, `${slot}.svg`);
    writeFileSync(svgPath, buildPlaceholderSvg(/** @type {keyof typeof SLOT_SPECS} */ (slot)), 'utf8');
  }

  /** @type {Record<string, any>} */
  let existingReady = {};
  if (existsSync(MANIFEST_PATH)) {
    try {
      const parsed = AssetsManifestSchema.parse(JSON.parse(readFileSync(MANIFEST_PATH, 'utf8')));
      for (const [id, entry] of Object.entries(parsed.assets)) {
        if (entry.status === 'ready') {
          existingReady[id] = entry;
        }
      }
    } catch {
      existingReady = {};
    }
  }

  /** @type {Record<string, any>} */
  const assetsRecord = {};
  for (const entry of SEED_ASSETS) {
    assetsRecord[entry.id] = existingReady[entry.id] ?? entry;
  }
  for (const [id, entry] of Object.entries(existingReady)) {
    if (!assetsRecord[id]) {
      assetsRecord[id] = entry;
    }
  }

  const manifest = AssetsManifestSchema.parse({
    schemaVersion: '1.0.0',
    generatedBy: 'scripts/generate_placeholders.mjs',
    assets: assetsRecord,
  });

  writeFileSync(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');

  console.log(
    `[gen:placeholders] Generated ${Object.keys(SLOT_SPECS).length} standard SVGs and wrote ${Object.keys(manifest.assets).length} manifest entries.`,
  );
}

main();
