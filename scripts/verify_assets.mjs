import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { AssetsManifestSchema, SLOT_SPECS } from '../src/schemas/asset-manifest.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const PUBLIC_DIR = resolve(ROOT, 'public');
const SRC_DIR = resolve(ROOT, 'src');
const MANIFEST_PATH = resolve(ROOT, 'src/data/assets-manifest.json');

const SCAN_EXTENSIONS = new Set(['.astro', '.tsx', '.ts', '.jsx', '.js', '.mdx']);
const ALLOWED_RAW_IMG_FILES = new Set([
  'src/components/common/GameAsset.astro',
  'src/components/common/GameAsset.tsx',
]);
const ALLOWED_PLACEHOLDER_REF_FILES = new Set([
  'src/schemas/asset-manifest.ts',
]);

/** @param {string} absPath */
function normalizeRel(absPath) {
  return relative(ROOT, absPath).replace(/\\/g, '/');
}

/** @param {string} dir */
function collectSourceFiles(dir) {
  /** @type {string[]} */
  const results = [];
  if (!existsSync(dir)) return results;

  for (const name of readdirSync(dir)) {
    const full = resolve(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) {
      results.push(...collectSourceFiles(full));
    } else if (SCAN_EXTENSIONS.has(extname(name))) {
      results.push(full);
    }
  }
  return results;
}

/** @param {string} svgPath */
function inspectSvgDimensions(svgPath) {
  const content = readFileSync(svgPath, 'utf8');
  const svgTagMatch = content.match(/<svg\b[^>]*>/i);
  if (!svgTagMatch) {
    throw new Error(`Missing <svg> root tag in ${normalizeRel(svgPath)}`);
  }
  const tag = svgTagMatch[0];
  const widthMatch = tag.match(/\bwidth=["'](\d+)["']/i);
  const heightMatch = tag.match(/\bheight=["'](\d+)["']/i);
  const viewBoxMatch = tag.match(/\bviewBox=["']([^"']+)["']/i);

  return {
    width: widthMatch ? Number(widthMatch[1]) : NaN,
    height: heightMatch ? Number(heightMatch[1]) : NaN,
    viewBox: viewBoxMatch ? viewBoxMatch[1].trim() : null,
  };
}

function main() {
  /** @type {string[]} */
  const errors = [];

  // 1. Validate manifest exists and conforms to Zod schema
  if (!existsSync(MANIFEST_PATH)) {
    console.error(`[verify:assets] FAIL: Missing manifest at ${normalizeRel(MANIFEST_PATH)}`);
    process.exit(1);
  }

  let manifestRaw;
  try {
    manifestRaw = JSON.parse(readFileSync(MANIFEST_PATH, 'utf8'));
  } catch (err) {
    console.error(`[verify:assets] FAIL: Invalid JSON in assets-manifest.json: ${String(err)}`);
    process.exit(1);
  }

  const parsed = AssetsManifestSchema.safeParse(manifestRaw);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      errors.push(`Schema error at "${issue.path.join('.') || '<root>'}": ${issue.message}`);
    }
  }

  // 2. Verify all 4 canonical placeholder SVGs exist and have exact locked dimensions
  for (const [slot, spec] of Object.entries(SLOT_SPECS)) {
    const svgPath = resolve(PUBLIC_DIR, 'placeholders', `${slot}.svg`);
    if (!existsSync(svgPath)) {
      errors.push(`Missing standard placeholder file: public/placeholders/${slot}.svg`);
      continue;
    }
    try {
      const dims = inspectSvgDimensions(svgPath);
      const expectedViewBox = `0 0 ${spec.width} ${spec.height}`;
      if (dims.width !== spec.width || dims.height !== spec.height || dims.viewBox !== expectedViewBox) {
        errors.push(
          `Dimension mismatch in public/placeholders/${slot}.svg: expected ${spec.width}x${spec.height} (viewBox "${expectedViewBox}"), got ${dims.width}x${dims.height} (viewBox "${dims.viewBox}")`,
        );
      }
    } catch (err) {
      errors.push(String(err));
    }
  }

  // 3. Verify every manifest placeholder entry points to an existing local file with exact slot dimensions
  const manifestAssets = parsed.success ? parsed.data.assets : {};
  for (const [id, entry] of Object.entries(manifestAssets)) {
    if (entry.status === 'placeholder') {
      const relPublicPath = entry.src.replace(/^\/+/, '');
      const filePath = resolve(PUBLIC_DIR, relPublicPath);
      if (!existsSync(filePath)) {
        errors.push(`Manifest entry "${id}" references missing placeholder file: public/${relPublicPath}`);
        continue;
      }
      try {
        const dims = inspectSvgDimensions(filePath);
        if (dims.width !== entry.width || dims.height !== entry.height) {
          errors.push(
            `Manifest entry "${id}" expects ${entry.width}x${entry.height}, but public/${relPublicPath} is ${dims.width}x${dims.height}`,
          );
        }
      } catch (err) {
        errors.push(`Manifest entry "${id}": ${String(err)}`);
      }
    }
  }

  // 4. Static scan src/ to block hardcoded <img>, raw /placeholders/, R2 URLs, and unknown <GameAsset id="...">
  const sourceFiles = collectSourceFiles(SRC_DIR);
  const referencedIds = new Set();

  for (const filePath of sourceFiles) {
    const rel = normalizeRel(filePath);
    const content = readFileSync(filePath, 'utf8');

    if (!ALLOWED_RAW_IMG_FILES.has(rel)) {
      const rawImgMatches = content.match(/<img\b/gi);
      if (rawImgMatches) {
        errors.push(
          `Forbidden raw <img> tag in ${rel} (${rawImgMatches.length} occurrence(s)). All game imagery must use <GameAsset id="..." />.`,
        );
      }
    }

    if (!ALLOWED_PLACEHOLDER_REF_FILES.has(rel)) {
      if (/['"`]\/placeholders\//.test(content)) {
        errors.push(
          `Forbidden hardcoded "/placeholders/" path in ${rel}. Reference assets via <GameAsset id="..." /> and assets-manifest.json.`,
        );
      }
      if (/https?:\/\/[^'"`\s]*r2\.dev\b/i.test(content)) {
        errors.push(
          `Forbidden hardcoded R2 URL in ${rel}. Manage all R2 URLs through assets-manifest.json.`,
        );
      }
    }

    const gameAssetIdRegex = /<(?:React)?GameAsset\b[^>]*\bid=["']([^"']+)["']/g;
    let match;
    while ((match = gameAssetIdRegex.exec(content)) !== null) {
      const assetId = match[1];
      referencedIds.add(assetId);
      if (parsed.success && !(assetId in manifestAssets)) {
        errors.push(`Unknown <GameAsset id="${assetId}" /> in ${rel} — not found in src/data/assets-manifest.json.`);
      }
    }
  }

  if (errors.length > 0) {
    console.error(`[verify:assets] FAILED with ${errors.length} error(s):`);
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  console.log(
    `[verify:assets] PASS — ${Object.keys(manifestAssets).length} manifest assets verified, 4 standard SVG slots exact, ${sourceFiles.length} source files scanned, ${referencedIds.size} <GameAsset /> reference(s) valid.`,
  );
}

main();
