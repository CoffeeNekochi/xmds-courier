import { useEffect, useState } from 'react';
import { EMBEDDABLE_OST_ALBUMS, EXTERNAL_OST_ALBUMS } from '@/data/ost-catalog';
import { BRAND } from '@/lib/brand';
import { cn } from '@/lib/cn';

export function OstRadioBar() {
  const [expanded, setExpanded] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [activeId, setActiveId] = useState<string>(EMBEDDABLE_OST_ALBUMS[0]?.id ?? '');
  const [sessionSeconds, setSessionSeconds] = useState(0);

  const activeAlbum =
    EMBEDDABLE_OST_ALBUMS.find((album) => album.id === activeId) ?? EMBEDDABLE_OST_ALBUMS[0];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSessionSeconds((prev) => prev + 1);
    }, 1000);

    const onExternalOpen = (ev: Event) => {
      const detail = (ev as CustomEvent<{ albumId?: string }>).detail;
      if (detail?.albumId && EMBEDDABLE_OST_ALBUMS.some((a) => a.id === detail.albumId)) {
        setActiveId(detail.albumId);
      }
      setHasOpened(true);
      setExpanded(true);
    };

    window.addEventListener('xmds:ost-open', onExternalOpen);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('xmds:ost-open', onExternalOpen);
    };
  }, []);

  const handleToggle = () => {
    setHasOpened(true);
    setExpanded((prev) => !prev);
  };

  const handleSelectAlbum = (id: string) => {
    setActiveId(id);
    setHasOpened(true);
    setExpanded(true);
  };

  return (
    <aside
      aria-label="深夜車載 OST 電臺常駐列"
      data-testid="ost-radio-shell"
      className="fixed inset-x-0 bottom-0 z-50 rounded-none border-t border-ost-border bg-ost-bg text-ost-text"
    >
      {/* Expandable Spotify Embed Drawer — kept mounted after first open so collapsing or page navigation never interrupts playback */}
      {hasOpened && activeAlbum && (
        <div
          aria-hidden={!expanded}
          data-testid="ost-radio-drawer"
          className={cn(
            'overflow-hidden border-b border-ost-border bg-[#121212] transition-[max-height,opacity] duration-200 ease-out',
            expanded ? 'max-h-[420px] opacity-100' : 'pointer-events-none max-h-0 border-b-0 opacity-0',
          )}
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="min-w-0">
                <p className="truncate font-serif text-sm tracking-wide text-ost-text">
                  {activeAlbum.title}
                </p>
                <p className="truncate text-[11px] text-ost-muted">{activeAlbum.note}</p>
              </div>
              <a
                href={activeAlbum.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 rounded-none border border-ost-border px-2.5 py-1 font-mono text-[11px] text-ost-accent transition hover:border-ost-accent hover:bg-ost-accent/10"
              >
                在 {activeAlbum.platform} 開啟 →
              </a>
            </div>

            <iframe
              key={activeAlbum.id}
              title={`Spotify OST 播放器：${activeAlbum.title}`}
              src={activeAlbum.embedUrl}
              width="100%"
              height="152"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="block w-full rounded-none border border-ost-border bg-black"
            />

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-ost-border pt-2 text-[11px] text-ost-muted">
              <span className="font-mono tracking-wider uppercase text-ost-text/80">
                其他官方導聽：
              </span>
              {EXTERNAL_OST_ALBUMS.map((item) => (
                <a
                  key={item.id}
                  href={item.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-ost-border underline-offset-4 transition hover:text-ost-accent hover:decoration-ost-accent"
                >
                  {item.shortLabel}（{item.platform}）
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Always-visible slim #171717 anchor bar */}
      <div className="mx-auto flex h-12 max-w-6xl items-center justify-between gap-2 px-3 sm:px-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden="true"
            className="inline-block h-3.5 w-1 shrink-0 bg-ost-accent"
          />
          <div className="min-w-0">
            <p className="truncate font-serif text-xs font-medium tracking-wider text-ost-text sm:text-sm">
              {BRAND.ostSubtitle}
            </p>
          </div>
          <span
            data-testid="ost-persist-uptime"
            className="hidden shrink-0 font-mono text-[11px] tabular-nums text-ost-muted md:inline"
          >
            {hasOpened ? `TUNED · ${sessionSeconds}s` : `STANDBY · ${sessionSeconds}s`}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <div className="hidden items-center gap-1 sm:flex" role="group" aria-label="切換 OST 專輯">
            {EMBEDDABLE_OST_ALBUMS.map((album) => {
              const isSelected = activeAlbum?.id === album.id;
              return (
                <button
                  key={album.id}
                  type="button"
                  onClick={() => handleSelectAlbum(album.id)}
                  className={cn(
                    'cursor-pointer rounded-none border px-2 py-1 font-mono text-[11px] transition',
                    isSelected
                      ? 'border-ost-accent bg-ost-accent/15 text-ost-accent'
                      : 'border-ost-border text-ost-muted hover:border-ost-text/40 hover:text-ost-text',
                  )}
                >
                  {album.shortLabel}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleToggle}
            aria-expanded={expanded}
            data-testid="ost-toggle-btn"
            className="cursor-pointer rounded-none border border-ost-accent/70 bg-ost-accent/15 px-2.5 py-1 text-xs font-medium tracking-wide text-ost-text transition hover:bg-ost-accent hover:text-[#171717]"
          >
            {expanded ? '收合電臺 ▼' : '展開電臺 ▲'}
          </button>
        </div>
      </div>
    </aside>
  );
}
