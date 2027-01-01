import rawManifest from '@/data/assets-manifest.json';
import { AssetsManifestSchema, type AssetEntry } from '@/schemas/asset-manifest';

const parsedManifest = AssetsManifestSchema.parse(rawManifest);

export type AssetId = keyof typeof rawManifest.assets;

export const ASSETS_MANIFEST = parsedManifest;

export function getAsset(id: AssetId): AssetEntry {
  const entry = parsedManifest.assets[id];
  if (!entry) {
    throw new Error(`[GameAsset] Unknown asset id "${String(id)}" in src/data/assets-manifest.json`);
  }
  return entry;
}

export function getObjectPosition(entry: AssetEntry): string {
  return `${entry.focalPoint.x}% ${entry.focalPoint.y}%`;
}
