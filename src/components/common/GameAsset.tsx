import type { CSSProperties } from 'react';
import { getAsset, getObjectPosition, type AssetId } from '@/lib/assets';

export interface GameAssetProps {
  id: AssetId;
  alt?: string;
  className?: string;
  fit?: 'cover' | 'contain';
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync' | 'auto';
  style?: CSSProperties;
}

export function GameAsset({
  id,
  alt,
  className = '',
  fit = 'cover',
  loading = 'lazy',
  decoding = 'async',
  style,
}: GameAssetProps) {
  const asset = getAsset(id);
  const objectPosition = getObjectPosition(asset);
  const fitClass = fit === 'contain' ? 'object-contain' : 'object-cover';

  return (
    <img
      src={asset.src}
      alt={alt ?? asset.alt}
      width={asset.width}
      height={asset.height}
      loading={loading}
      decoding={decoding}
      referrerPolicy={asset.status === 'ready' ? 'no-referrer' : undefined}
      data-asset-id={asset.id}
      data-asset-slot={asset.slot}
      data-asset-status={asset.status}
      style={{ objectPosition, ...style }}
      className={`block max-w-full h-auto ${fitClass} ${className}`.trim()}
    />
  );
}
