import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { GameAsset } from '@/components/common/GameAsset';
import {
  CHARACTER_GROUP_TABS,
  MAIN_CHARACTERS,
  type CharacterGroup,
  type MainCharacter,
} from '@/data/characters';
import { cn } from '@/lib/cn';

function findInitialSlug(): string | null {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get('char');
}

export function CharacterStage() {
  const [group, setGroup] = useState<'all' | CharacterGroup>('all');
  const [activeSlug, setActiveSlug] = useState<string>(MAIN_CHARACTERS[0].slug);
  const [direction, setDirection] = useState<number>(1);
  const reducedMotion = useReducedMotion();
  const touchStartX = useRef<number | null>(null);
  const thumbRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const slug = findInitialSlug();
    if (slug && MAIN_CHARACTERS.some((c) => c.slug === slug)) {
      setActiveSlug(slug);
    }
  }, []);

  const filteredList = useMemo(
    () =>
      group === 'all'
        ? MAIN_CHARACTERS
        : MAIN_CHARACTERS.filter((c) => c.group === group),
    [group],
  );

  const index = Math.max(
    0,
    filteredList.findIndex((c) => c.slug === activeSlug),
  );
  const current: MainCharacter = filteredList[index] ?? filteredList[0] ?? MAIN_CHARACTERS[0];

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

  const handleSelectGroup = (nextGroup: 'all' | CharacterGroup) => {
    setGroup(nextGroup);
    const nextPool =
      nextGroup === 'all'
        ? MAIN_CHARACTERS
        : MAIN_CHARACTERS.filter((c) => c.group === nextGroup);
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

  return (
    <section
      data-testid="character-stage"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full overflow-hidden bg-canvas"
    >
      {/* Top editorial subheader + official group tabs */}
      <div className="border-b border-border bg-surface/90">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="min-w-0">
            <p className="font-serif text-sm font-medium tracking-[0.12em] text-foreground sm:text-base">
              圍繞着消滅都市的人們
            </p>
          </div>

          <div
            role="tablist"
            aria-label="主要角色群組分類"
            className="flex flex-wrap items-center gap-1.5"
          >
            {CHARACTER_GROUP_TABS.map((tab) => {
              const isSelected = group === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  data-testid={`group-tab-${tab.id}`}
                  onClick={() => handleSelectGroup(tab.id)}
                  className={cn(
                    'cursor-pointer rounded-none border px-2.5 py-1 text-xs font-medium tracking-wider transition',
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
      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-14">
        {/* Diagonal architectural backdrop panel */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 hidden h-full w-[46%] bg-surface lg:block"
          style={{ clipPath: 'polygon(14% 0, 100% 0, 100% 100%, 0 100%)' }}
        />

        {/* Giant background typographic watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-6 select-none overflow-hidden whitespace-nowrap font-serif text-6xl font-bold tracking-[0.16em] text-watermark sm:text-8xl lg:text-[124px]"
        >
          {current.nameEn}
        </div>

        <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.1fr)] lg:gap-12">
          {/* Official Cutout Portrait Column — clean, zero NO.01 overlay or slot debug bar */}
          <div className="relative mx-auto flex w-full max-w-[360px] items-end justify-center sm:max-w-[400px] lg:max-w-[440px]">
            <div className="relative flex h-[440px] w-full items-end justify-center overflow-hidden border border-border bg-gradient-to-b from-surface/70 via-canvas to-surface px-4 pt-6 sm:h-[520px]">
              {/* Subtle horizontal architectural line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 bottom-6 h-px bg-border-strong/20"
              />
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
                  className="flex h-full w-full items-end justify-center"
                >
                  <GameAsset
                    id={current.fullAssetId}
                    fit="contain"
                    loading="eager"
                    className="max-h-full w-auto"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Editorial Character Dossier Column — no attribute, no type, no OST button */}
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
                <div className="space-y-2.5 border-b border-border-strong pb-4">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                    <span className="border border-border-strong bg-ink-block px-2.5 py-0.5 text-ost-text">
                      {current.groupLabel}
                    </span>
                    <span className="border border-border px-2.5 py-0.5 text-muted-foreground">
                      {current.chapterRef}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1.5 pt-1">
                    <h1
                      data-testid="character-active-name"
                      className="font-serif text-3xl font-bold tracking-[0.08em] text-foreground sm:text-5xl"
                    >
                      {current.nameZh}
                    </h1>
                    <span className="font-serif text-base tracking-[0.16em] text-muted-foreground sm:text-lg">
                      {current.nameJp}
                    </span>
                    {current.cv && (
                      <span
                        data-testid="character-active-cv"
                        className="border border-border bg-surface px-2.5 py-0.5 font-mono text-xs text-foreground"
                      >
                        CV：{current.cv}
                      </span>
                    )}
                  </div>
                  <p className="font-mono text-xs tracking-[0.18em] uppercase text-muted-foreground">
                    {current.role} // {current.nameEn}
                  </p>
                </div>

                {/* Classic Dialogue Strip */}
                <blockquote
                  data-testid="character-active-quote"
                  className="border-l-4 border-heritage bg-quote px-4 py-3.5 font-serif text-sm font-bold leading-relaxed text-quote-foreground sm:text-base"
                >
                  {current.quote}
                </blockquote>

                <p className="text-sm leading-[1.9] text-foreground/90 sm:text-base">
                  {current.profile}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                  <span className="font-mono text-xs text-muted-foreground">
                    鍵盤 ← / → 或手機左右滑動切換 · {index + 1} / {filteredList.length}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => selectByIndex(index - 1)}
                      data-testid="character-prev-btn"
                      className="cursor-pointer rounded-none border border-border-strong bg-canvas px-4 py-2 font-mono text-xs font-medium text-foreground transition hover:bg-primary hover:text-primary-foreground"
                    >
                      ← 上一位
                    </button>
                    <button
                      type="button"
                      onClick={() => selectByIndex(index + 1)}
                      data-testid="character-next-btn"
                      className="cursor-pointer rounded-none border border-border-strong bg-canvas px-4 py-2 font-mono text-xs font-medium text-foreground transition hover:bg-primary hover:text-primary-foreground"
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

      {/* Bottom 21-Character Carousel */}
      <div className="border-t border-border-strong bg-surface py-5">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-muted-foreground">
            <span>MAIN CHARACTERS · {filteredList.length} PROFILES</span>
            <span>← / → KEYBOARD OR SWIPE</span>
          </div>

          <div
            role="tablist"
            aria-label="主要角色切換列"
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
                    'group relative flex w-[88px] shrink-0 cursor-pointer flex-col border bg-canvas text-left transition',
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
                    <div className="aspect-square w-full overflow-hidden bg-surface">
                      <GameAsset
                        id={char.iconAssetId}
                        fit="cover"
                        loading="eager"
                        className="h-full w-full"
                      />
                    </div>
                    <p className="mt-1.5 truncate font-serif text-xs font-bold text-foreground">
                      {char.nameZh}
                    </p>
                    <p className="truncate font-mono text-[10px] text-muted-foreground">
                      {char.nameJp}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Subtle wiki-style source attribution footnote — clean, unobtrusive */}
          <p className="mt-4 border-t border-border pt-3 text-[11px] leading-relaxed text-muted-foreground">
            立繪與角色基礎資料出處參考：
            <a
              href="https://shoumetsu-0.wfs.games/character/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-border underline-offset-4 transition hover:text-foreground"
            >
              《消滅都市0.》官方網站（shoumetsu-0.wfs.games）
            </a>
            {' '}© WFS Developed by WRIGHT FLYER STUDIOS（僅作非營利社群紀念整理使用）。
          </p>
        </div>
      </div>
    </section>
  );
}
