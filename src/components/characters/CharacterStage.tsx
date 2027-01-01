import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { GameAsset } from '@/components/common/GameAsset';
import {
  ATTRIBUTE_COLOR_VAR,
  CORE_CHARACTERS,
  FACTION_TABS,
  type CharacterFaction,
  type CoreCharacter,
} from '@/data/characters';
import { cn } from '@/lib/cn';

function findInitialSlug(): string | null {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get('char');
}

export function CharacterStage() {
  const [faction, setFaction] = useState<'all' | CharacterFaction>('all');
  const [activeSlug, setActiveSlug] = useState<string>(CORE_CHARACTERS[0].slug);
  const [direction, setDirection] = useState<number>(1);
  const reducedMotion = useReducedMotion();
  const touchStartX = useRef<number | null>(null);
  const thumbRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const slug = findInitialSlug();
    if (slug && CORE_CHARACTERS.some((c) => c.slug === slug)) {
      setActiveSlug(slug);
    }
  }, []);

  const filteredList = useMemo(
    () =>
      faction === 'all'
        ? CORE_CHARACTERS
        : CORE_CHARACTERS.filter((c) => c.faction === faction),
    [faction],
  );

  const index = Math.max(
    0,
    filteredList.findIndex((c) => c.slug === activeSlug),
  );
  const current: CoreCharacter = filteredList[index] ?? filteredList[0] ?? CORE_CHARACTERS[0];

  const selectByIndex = useCallback(
    (nextIndex: number) => {
      const total = filteredList.length;
      if (total === 0) return;
      const wrapped = ((nextIndex % total) + total) % total;
      const nextChar = filteredList[wrapped];
      if (!nextChar) return;
      setDirection(nextIndex >= index ? 1 : -1);
      setActiveSlug(nextChar.slug);

      if (typeof window !== 'undefined') {
        const url = new URL(window.location.href);
        url.searchParams.set('char', nextChar.slug);
        window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
      }
    },
    [filteredList, index],
  );

  const handleSelectFaction = (nextFaction: 'all' | CharacterFaction) => {
    setFaction(nextFaction);
    const nextPool =
      nextFaction === 'all'
        ? CORE_CHARACTERS
        : CORE_CHARACTERS.filter((c) => c.faction === nextFaction);
    if (nextPool.length > 0 && !nextPool.some((c) => c.slug === activeSlug)) {
      setDirection(1);
      setActiveSlug(nextPool[0].slug);
    }
  };

  useEffect(() => {
    const btn = thumbRefs.current[current.slug];
    if (btn) {
      btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [current.slug]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        selectByIndex(index + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        selectByIndex(index - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [index, selectByIndex]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) selectByIndex(index + 1);
      else selectByIndex(index - 1);
    }
  };

  const handlePlayCharacterOst = () => {
    window.dispatchEvent(
      new CustomEvent('xmds:ost-open', {
        detail: { albumId: current.ostAlbumId },
      }),
    );
  };

  const attrColor = ATTRIBUTE_COLOR_VAR[current.attribute];

  return (
    <section
      data-testid="character-stage"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full overflow-hidden bg-canvas"
    >
      {/* Top editorial subheader + official faction filter strip */}
      <div className="border-b border-border bg-surface/90">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5">
          <div className="min-w-0">
            <p className="font-serif text-xs tracking-[0.12em] text-foreground sm:text-sm">
              同乘者檔案｜在都市夜色中相遇的那些人
            </p>
          </div>

          <div
            role="tablist"
            aria-label="角色陣營分類"
            className="flex flex-wrap items-center gap-1.5"
          >
            {FACTION_TABS.map((tab) => {
              const isSelected = faction === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  data-testid={`faction-tab-${tab.id}`}
                  onClick={() => handleSelectFaction(tab.id)}
                  className={cn(
                    'cursor-pointer rounded-none border px-2.5 py-1 text-[11px] font-medium tracking-wider transition',
                    isSelected
                      ? 'border-border-strong bg-primary text-primary-foreground'
                      : 'border-border bg-canvas text-muted-foreground hover:border-border-strong hover:text-foreground',
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main full-bleed theatrical stage */}
      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 hidden h-full w-[44%] bg-surface lg:block"
          style={{ clipPath: 'polygon(14% 0, 100% 0, 100% 100%, 0 100%)' }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-6 select-none overflow-hidden whitespace-nowrap font-serif text-6xl font-bold tracking-[0.16em] text-watermark sm:text-8xl lg:text-[120px]"
        >
          {current.nameEn}
        </div>

        <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12">
          {/* Portrait Stage Column */}
          <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[420px]">
            <div
              aria-hidden="true"
              className="absolute -left-2 top-6 z-20 px-1.5 py-3 text-white shadow-sm sm:-left-3"
              style={{
                background: 'linear-gradient(30deg, #D99EAE 1%, #AB8BC4 100%)',
                writingMode: 'vertical-rl',
              }}
            >
              <span className="font-mono text-[11px] font-bold tracking-[0.22em]">
                NO.{current.order} · {current.nameJp}
              </span>
            </div>

            <div className="relative overflow-hidden border border-border-strong bg-[#111317] p-2">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.slug}
                  initial={
                    reducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction * 34 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    reducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction * -28 }
                  }
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="w-full"
                >
                  <GameAsset
                    id={current.fullAssetId}
                    loading="eager"
                    className="aspect-[1024/1440] w-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="mt-2 flex items-center justify-between border-t border-white/15 px-1 pt-1.5 font-mono text-[10px] tracking-widest text-[#B5BDC9]">
                <span>{current.fullAssetId}</span>
                <span>1024×1440 SLOT</span>
              </div>
            </div>
          </div>

          {/* Editorial Character Dossier Column */}
          <div className="min-w-0">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.slug}
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="space-y-6"
              >
                <div className="space-y-2 border-b border-border-strong pb-4">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                    <span className="border border-border-strong bg-ink-block px-2 py-0.5 text-ost-text">
                      {current.factionLabel}
                    </span>
                    <span className="border border-border-strong px-2 py-0.5 text-foreground">
                      {current.arc}
                    </span>
                    <span className="inline-flex items-center gap-1.5 border border-border-strong px-2 py-0.5 text-foreground">
                      <span
                        aria-hidden="true"
                        className="inline-block h-2 w-2 rotate-45"
                        style={{ backgroundColor: attrColor }}
                      />
                      {current.attribute}屬性
                    </span>
                    <span className="border border-border px-2 py-0.5 text-muted-foreground">
                      {current.type}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 pt-1">
                    <h1
                      data-testid="character-active-name"
                      className="font-serif text-3xl font-bold tracking-[0.08em] text-foreground sm:text-5xl"
                    >
                      {current.nameZh}
                    </h1>
                    <span className="font-serif text-base tracking-[0.16em] text-muted-foreground sm:text-lg">
                      {current.nameJp}
                    </span>
                    {current.cv !== '—' && (
                      <span
                        data-testid="character-active-cv"
                        className="border border-border bg-surface px-2 py-0.5 font-mono text-xs text-foreground"
                      >
                        CV：{current.cv}
                      </span>
                    )}
                  </div>
                  <p className="font-mono text-xs tracking-[0.18em] uppercase text-muted-foreground">
                    {current.role} // {current.nameEn}
                  </p>
                </div>

                {/* Classic Dialogue Strip (replaces CV audio files per compliance red line) */}
                <blockquote
                  data-testid="character-active-quote"
                  className="border-l-4 border-heritage bg-quote px-4 py-3.5 font-serif text-sm font-bold leading-relaxed text-quote-foreground sm:text-base"
                >
                  {current.quote}
                </blockquote>

                <p className="text-sm leading-[1.85] text-foreground/90 sm:text-base">
                  {current.profile}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                  <button
                    type="button"
                    onClick={handlePlayCharacterOst}
                    data-testid="character-ost-trigger"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-none border border-border-strong bg-ink-block px-4 py-2.5 text-xs font-medium tracking-wider text-ost-text transition hover:border-heritage hover:text-heritage"
                  >
                    <span aria-hidden="true" className="text-heritage">
                      ♪
                    </span>
                    開啟常駐電臺 · {current.ostTrackHint}
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => selectByIndex(index - 1)}
                      data-testid="character-prev-btn"
                      className="cursor-pointer rounded-none border border-border-strong bg-canvas px-3.5 py-2 font-mono text-xs font-medium text-foreground transition hover:bg-primary hover:text-primary-foreground"
                    >
                      ← 上一位
                    </button>
                    <button
                      type="button"
                      onClick={() => selectByIndex(index + 1)}
                      data-testid="character-next-btn"
                      className="cursor-pointer rounded-none border border-border-strong bg-canvas px-3.5 py-2 font-mono text-xs font-medium text-foreground transition hover:bg-primary hover:text-primary-foreground"
                    >
                      下一位 →
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Bottom Character 1:1 Avatar Carousel */}
      <div className="border-t border-border-strong bg-surface py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-muted-foreground">
            <span>
              CAST CAROUSEL · {filteredList.length} CHARACTERS · 鍵盤 ← / → 或滑動切換
            </span>
            <span>UNIT_ICON 128×128</span>
          </div>

          <div
            role="tablist"
            aria-label="主線核心角色切換列"
            className="flex gap-2.5 overflow-x-auto pb-2 [scrollbar-width:thin]"
          >
            {filteredList.map((char, i) => {
              const isSelected = char.slug === current.slug;
              return (
                <button
                  key={char.slug}
                  ref={(el) => {
                    thumbRefs.current[char.slug] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  data-testid={`character-thumb-${char.slug}`}
                  onClick={() => selectByIndex(i)}
                  className={cn(
                    'group relative flex w-[84px] shrink-0 cursor-pointer flex-col border bg-canvas text-left transition',
                    isSelected
                      ? 'border-border-strong ring-1 ring-border-strong'
                      : 'border-border opacity-75 hover:border-border-strong hover:opacity-100',
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="block h-1 w-full"
                    style={
                      isSelected
                        ? { background: 'linear-gradient(30deg, #D99EAE 1%, #AB8BC4 100%)' }
                        : { backgroundColor: 'transparent' }
                    }
                  />
                  <div className="p-1.5">
                    <GameAsset
                      id={char.iconAssetId}
                      loading="eager"
                      className="aspect-square w-full"
                    />
                    <p className="mt-1.5 truncate font-serif text-xs font-bold text-foreground">
                      {char.nameZh}
                    </p>
                    <p className="truncate font-mono text-[10px] text-muted-foreground">
                      {char.order} · {char.attribute}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
