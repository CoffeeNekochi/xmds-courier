export type OstProvider = 'spotify' | 'youtube' | 'external';

export interface OstAlbumItem {
  id: string;
  shortLabel: string;
  title: string;
  year: string;
  platform: 'Spotify' | 'Apple Music' | 'LINE MUSIC' | 'Bilibili' | 'YouTube';
  provider: OstProvider;
  embedUrl?: string;
  externalUrl: string;
  note: string;
}

export const OST_CATALOG: readonly OstAlbumItem[] = [
  {
    id: 'ost-1-spotify',
    shortLabel: 'OST 1',
    title: '消滅都市 ORIGINAL SOUNDTRACK',
    year: '2015',
    platform: 'Spotify',
    provider: 'spotify',
    embedUrl: 'https://open.spotify.com/embed/album/1GIqIa6wwu2AnuEUpamRPA?utm_source=generator&theme=0',
    externalUrl: 'https://open.spotify.com/album/1GIqIa6wwu2AnuEUpamRPA',
    note: '官方正版串流（登入 Spotify 可播全曲，未登入可聽 30 秒試聽）',
  },
  {
    id: 'ost-anime-spotify',
    shortLabel: '動畫 OST',
    title: 'TVアニメ「消滅都市」ORIGINAL SOUNDTRACK',
    year: '2019',
    platform: 'Spotify',
    provider: 'spotify',
    embedUrl: 'https://open.spotify.com/embed/album/55y4z6CgNz5FO9d8nJ9qij?utm_source=generator&theme=0',
    externalUrl: 'https://open.spotify.com/album/55y4z6CgNz5FO9d8nJ9qij',
    note: '動畫版官方原聲帶（Spotify Embed 支援跨頁不斷線）',
  },
  {
    id: 'ost-2-apple',
    shortLabel: 'OST 2',
    title: '消滅都市 ORIGINAL SOUNDTRACK 2',
    year: '2018',
    platform: 'Apple Music',
    provider: 'external',
    externalUrl:
      'https://music.apple.com/jp/album/%E6%B6%88%E6%BB%85%E9%83%BD%E5%B8%82-original-soundtrack-2/1385906059?l=en-US',
    note: 'Apple Music JP 官方數位專輯',
  },
  {
    id: 'ost-afterlost-line',
    shortLabel: 'AFTERLOST',
    title: 'AFTERLOST - 消滅都市 ORIGINAL SOUNDTRACK',
    year: '2020',
    platform: 'LINE MUSIC',
    provider: 'external',
    externalUrl: 'https://music.line.me/webapp/album/mb0000000001c3d349',
    note: 'LINE MUSIC 官方原聲帶',
  },
  {
    id: 'ost-last-bilibili',
    shortLabel: 'LAST ALBUM',
    title: '消滅都市 LAST ALBUM',
    year: '2020',
    platform: 'Bilibili',
    provider: 'external',
    externalUrl: 'https://www.bilibili.com/video/BV1H3411N7zX/',
    note: '社群留存導聽參考（官方 YT 未公開時之替代索引）',
  },
] as const;

export const EMBEDDABLE_OST_ALBUMS = OST_CATALOG.filter(
  (item): item is OstAlbumItem & { embedUrl: string } =>
    (item.provider === 'spotify' || item.provider === 'youtube') && Boolean(item.embedUrl),
);

export const EXTERNAL_OST_ALBUMS = OST_CATALOG.filter((item) => item.provider === 'external');
