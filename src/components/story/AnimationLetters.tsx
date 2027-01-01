import { useState } from 'react';
import { cn } from '@/lib/cn';
import type { RescuedDoc } from '@/lib/rescued';

interface AnimationLettersProps {
  letters: RescuedDoc[];
}

export function AnimationLetters({ letters }: AnimationLettersProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = letters[activeIndex] ?? letters[0];

  const handlePlayAnimeOst = () => {
    window.dispatchEvent(
      new CustomEvent('xmds:ost-open', {
        detail: { albumId: 'ost-anime-spotify' },
      }),
    );
  };

  if (!current) return null;

  return (
    <div className="space-y-8" data-testid="animation-letters-reader">
      {/* Episode selector strip (vol.01 - vol.12) */}
      <div className="border border-border-strong bg-surface p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2.5">
          <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-muted-foreground">
            DIRECTOR SHIMODA LETTERS · VOL.01 – VOL.12
          </p>
          <button
            type="button"
            onClick={handlePlayAnimeOst}
            className="cursor-pointer border border-border-strong bg-ink-block px-3 py-1 font-mono text-[11px] text-ost-text transition hover:border-heritage hover:text-heritage"
          >
            ♪ 配著 TV 動畫 OST 閱讀
          </button>
        </div>

        <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6 lg:grid-cols-12">
          {letters.map((letter, idx) => {
            const isSelected = idx === activeIndex;
            const num = String(idx + 1).padStart(2, '0');
            return (
              <button
                key={letter.slug}
                type="button"
                data-testid={`letter-tab-${num}`}
                aria-pressed={isSelected}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  'cursor-pointer rounded-none border py-2 font-mono text-xs font-medium transition',
                  isSelected
                    ? 'border-border-strong bg-primary text-primary-foreground'
                    : 'border-border bg-canvas text-foreground hover:border-border-strong',
                )}
              >
                vol.{num}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Letter Reading Card */}
      <article
        data-testid="active-letter-article"
        className="border border-border-strong bg-canvas p-6 sm:p-10"
      >
        <header className="border-b border-border-strong pb-4">
          <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-muted-foreground">
            RESCUED ARCHIVE // {current.slug.toUpperCase()}
          </p>
          <h2 className="mt-1 font-serif text-2xl font-bold tracking-wide text-foreground sm:text-3xl">
            {current.title}
          </h2>
          <p className="mt-2 font-mono text-[11px] text-muted-foreground">
            舊站原文存檔：
            <a
              href={current.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-border underline-offset-4 hover:text-foreground"
            >
              {current.sourceUrl}
            </a>
          </p>
        </header>

        <div className="mt-6 space-y-4 text-sm leading-[1.9] text-foreground sm:text-base">
          {current.paragraphs.map((block, idx) => {
            if (block.type === 'h2') {
              return (
                <h3
                  key={idx}
                  className="border-l-4 border-heritage pl-3 pt-4 font-serif text-lg font-bold text-foreground sm:text-xl"
                >
                  {block.text}
                </h3>
              );
            }
            if (block.type === 'h3') {
              return (
                <h4
                  key={idx}
                  className="pt-2 font-serif text-base font-bold text-foreground"
                >
                  {block.text}
                </h4>
              );
            }
            if (block.type === 'li') {
              return (
                <p key={idx} className="pl-4 text-muted-foreground">
                  ・{block.text}
                </p>
              );
            }
            return <p key={idx}>{block.text}</p>;
          })}
        </div>

        <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-border-strong pt-5">
          <button
            type="button"
            disabled={activeIndex === 0}
            onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
            className="cursor-pointer border border-border-strong px-4 py-2 font-mono text-xs text-foreground transition hover:bg-primary hover:text-primary-foreground disabled:cursor-not-allowed disabled:opacity-35"
          >
            ← 上一篇（vol.{String(Math.max(1, activeIndex)).padStart(2, '0')}）
          </button>
          <span className="font-mono text-xs text-muted-foreground">
            {activeIndex + 1} / {letters.length}
          </span>
          <button
            type="button"
            disabled={activeIndex === letters.length - 1}
            onClick={() => setActiveIndex((i) => Math.min(letters.length - 1, i + 1))}
            className="cursor-pointer border border-border-strong px-4 py-2 font-mono text-xs text-foreground transition hover:bg-primary hover:text-primary-foreground disabled:cursor-not-allowed disabled:opacity-35"
          >
            下一篇（vol.{String(Math.min(letters.length, activeIndex + 2)).padStart(2, '0')}） →
          </button>
        </footer>
      </article>
    </div>
  );
}
