import { useEffect, useState } from 'react';
import { GameAsset } from '@/components/common/GameAsset';
import {
  GLOSSARY_HINTS,
  SPOILER_LEVEL_OPTIONS,
  STORY_ARCS,
} from '@/data/story-timeline';
import { cn } from '@/lib/cn';

const STORAGE_KEY = 'xmds-spoiler-level';

export function StoryTimeline() {
  const [spoilerLevel, setSpoilerLevel] = useState<number>(2);
  const [expandedArcs, setExpandedArcs] = useState<Record<string, boolean>>({
    'arc-prologue': true,
    'arc-ch1-2': true,
  });
  const [unlockedSpoilers, setUnlockedSpoilers] = useState<Record<string, boolean>>({});
  const [activeGlossary, setActiveGlossary] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = Number(saved);
        if (parsed >= 1 && parsed <= 6) {
          setSpoilerLevel(parsed);
        }
      }
    } catch {
      // ignore localStorage restrictions
    }
  }, []);

  const handleChangeSpoilerLevel = (nextLevel: number) => {
    setSpoilerLevel(nextLevel);
    setUnlockedSpoilers({});
    try {
      window.localStorage.setItem(STORAGE_KEY, String(nextLevel));
    } catch {
      // ignore
    }
  };

  const toggleArc = (id: string) => {
    setExpandedArcs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const unlockArcSpoiler = (id: string) => {
    setUnlockedSpoilers((prev) => ({ ...prev, [id]: true }));
    setExpandedArcs((prev) => ({ ...prev, [id]: true }));
  };

  const triggerOst = (albumId: 'ost-1-spotify' | 'ost-anime-spotify') => {
    window.dispatchEvent(new CustomEvent('xmds:ost-open', { detail: { albumId } }));
  };

  return (
    <div className="space-y-8" data-testid="story-timeline">
      {/* Spoiler Guard Control Bar */}
      <section
        aria-label="防雷進度濾鏡"
        className="border border-border-strong bg-surface p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-muted-foreground">
              SPOILER GUARD // LOCAL PROGRESS FILTER
            </p>
            <h2 className="mt-1 font-serif text-lg font-bold text-foreground">
              防雷進度濾鏡（設定自動記於本機）
            </h2>
          </div>
          <span
            data-testid="spoiler-current-level"
            className="border border-border-strong bg-ink-block px-2.5 py-1 font-mono text-xs text-ost-text"
          >
            進度上限：LEVEL {spoilerLevel} / 6
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {SPOILER_LEVEL_OPTIONS.map((opt) => {
            const selected = spoilerLevel === opt.level;
            return (
              <button
                key={opt.level}
                type="button"
                data-testid={`spoiler-level-${opt.level}`}
                aria-pressed={selected}
                onClick={() => handleChangeSpoilerLevel(opt.level)}
                className={cn(
                  'cursor-pointer rounded-none border px-3 py-2 text-left text-xs transition',
                  selected
                    ? 'border-border-strong bg-primary font-semibold text-primary-foreground'
                    : 'border-border bg-canvas text-foreground hover:border-border-strong',
                )}
              >
                <span className="mr-2 font-mono opacity-75">0{opt.level}</span>
                {opt.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Glossary Quick Popover Strip */}
      {activeGlossary && GLOSSARY_HINTS[activeGlossary] && (
        <div
          role="status"
          data-testid="glossary-popover"
          className="flex flex-wrap items-start justify-between gap-3 border border-border-strong bg-ink-block p-4 text-ost-text"
        >
          <div className="min-w-0 space-y-1">
            <p className="font-mono text-[11px] tracking-widest text-ost-accent">
              GLOSSARY // {GLOSSARY_HINTS[activeGlossary].jp}
            </p>
            <p className="font-serif text-base font-bold">{activeGlossary}</p>
            <p className="text-xs leading-relaxed text-ost-muted">
              {GLOSSARY_HINTS[activeGlossary].desc}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveGlossary(null)}
            className="cursor-pointer border border-ost-border px-2.5 py-1 font-mono text-xs text-ost-muted hover:border-ost-accent hover:text-ost-text"
          >
            關閉 ✕
          </button>
        </div>
      )}

      {/* Interactive Vertical Timeline */}
      <ol className="relative space-y-6 border-l-2 border-border-strong pl-5 sm:pl-8">
        {STORY_ARCS.map((arc) => {
          const isSpoilerLocked = arc.level > spoilerLevel && !unlockedSpoilers[arc.id];
          const isExpanded = Boolean(expandedArcs[arc.id]);

          return (
            <li
              key={arc.id}
              data-testid={`story-arc-${arc.id}`}
              className="relative border border-border-strong bg-canvas"
            >
              {/* 45deg diamond timeline marker */}
              <span
                aria-hidden="true"
                className="absolute -left-[29px] top-6 block h-3 w-3 rotate-45 border border-border-strong sm:-left-[41px]"
                style={
                  isSpoilerLocked
                    ? { backgroundColor: '#ffffff' }
                    : { background: 'linear-gradient(30deg, #D99EAE 1%, #AB8BC4 100%)' }
                }
              />

              {/* Arc Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface/70 px-4 py-4 sm:px-6">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-muted-foreground">
                    {arc.eraLabel}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-bold text-foreground sm:text-2xl">
                    {arc.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">{arc.subtitle}</p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => triggerOst(arc.ostAlbumId)}
                    className="cursor-pointer border border-border-strong bg-ink-block px-3 py-1.5 font-mono text-[11px] text-ost-text transition hover:border-heritage hover:text-heritage"
                  >
                    ♪ {arc.ostLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleArc(arc.id)}
                    aria-expanded={isExpanded}
                    className="cursor-pointer border border-border-strong bg-canvas px-3 py-1.5 font-mono text-xs text-foreground transition hover:bg-primary hover:text-primary-foreground"
                  >
                    {isExpanded ? '收合 ▲' : '展開 ▼'}
                  </button>
                </div>
              </div>

              {/* Arc Body (with Spoiler Guard blur overlay when above user progress) */}
              {isExpanded && (
                <div className="relative px-4 py-5 sm:px-6">
                  {isSpoilerLocked && (
                    <div
                      data-testid={`spoiler-overlay-${arc.id}`}
                      className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-canvas/75 p-4 text-center backdrop-blur-[2px]"
                    >
                      <p className="font-mono text-xs tracking-widest uppercase text-foreground">
                        SPOILER GUARD ACTIVE · 超出目前進度（LEVEL {arc.level}）
                      </p>
                      <button
                        type="button"
                        data-testid={`spoiler-unlock-${arc.id}`}
                        onClick={() => unlockArcSpoiler(arc.id)}
                        className="cursor-pointer border border-border-strong bg-ink-block px-5 py-2.5 text-xs font-bold tracking-wider text-ost-text transition hover:border-heritage hover:text-heritage"
                      >
                        我已了解有劇透，單獨展開此章 →
                      </button>
                    </div>
                  )}

                  <div
                    className={cn(
                      'space-y-6 transition',
                      isSpoilerLocked && 'pointer-events-none select-none blur-md',
                    )}
                  >
                    <p className="text-sm leading-[1.85] text-foreground">{arc.summary}</p>

                    <ul className="space-y-1.5 border-l-2 border-heritage pl-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {arc.highlights.map((item) => (
                        <li key={item}>・{item}</li>
                      ))}
                    </ul>

                    {/* Glossary Term Interactive Chips */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] uppercase text-muted-foreground">
                        名詞速查：
                      </span>
                      {arc.glossaryKeys.map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() =>
                            setActiveGlossary((prev) => (prev === term ? null : term))
                          }
                          className={cn(
                            'cursor-pointer border px-2 py-0.5 font-mono text-xs transition',
                            activeGlossary === term
                              ? 'border-border-strong bg-primary text-primary-foreground'
                              : 'border-border-strong/50 bg-surface text-foreground hover:border-border-strong',
                          )}
                        >
                          {term} ?
                        </button>
                      ))}
                    </div>

                    {/* Game-Style Visual Dialogue Cards */}
                    <div className="space-y-3 pt-1">
                      <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-muted-foreground">
                        SCENE DIALOGUE CARDS
                      </p>
                      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                        {arc.dialogues.map((dlg, idx) => (
                          <div
                            key={`${arc.id}-dlg-${idx}`}
                            className="flex items-start gap-3 border border-border-strong bg-surface p-3"
                            style={{ borderLeftWidth: '4px', borderLeftColor: dlg.accentColor }}
                          >
                            <div className="w-16 shrink-0 border border-border bg-[#111317] p-0.5">
                              <GameAsset
                                id={dlg.avatarAssetId}
                                loading="eager"
                                className="aspect-square w-full"
                              />
                            </div>
                            <div className="min-w-0 space-y-1">
                              <div className="flex flex-wrap items-baseline gap-2">
                                <span className="font-serif text-sm font-bold text-foreground">
                                  {dlg.speaker}
                                </span>
                                <span className="font-mono text-[10px] text-muted-foreground">
                                  {dlg.role}
                                </span>
                              </div>
                              <p className="font-serif text-xs leading-relaxed text-foreground sm:text-sm">
                                {dlg.line}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Preserved Wix external credits */}
                    {arc.wixCredits && arc.wixCredits.length > 0 && (
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-3 text-xs">
                        <span className="font-mono text-[11px] text-muted-foreground">
                          舊站翻譯與影音存檔：
                        </span>
                        {arc.wixCredits.map((c) => (
                          <a
                            key={c.href}
                            href={c.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline decoration-border-strong underline-offset-4 transition hover:text-muted-foreground"
                          >
                            {c.label} ↗
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
