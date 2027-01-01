import { useEffect, useState } from 'react';
import { cn } from '@/lib/cn';

interface RailSection {
  id: string;
  label: string;
}

const SECTIONS: readonly RailSection[] = [
  { id: 'hero', label: '00 主視覺' },
  { id: 'archive', label: '01 館藏入口' },
  { id: 'interlude', label: '02 都市記憶' },
  { id: 'dispatch', label: '03 補完日誌' },
] as const;

export function SectionRail() {
  const [activeId, setActiveId] = useState<string>('hero');

  useEffect(() => {
    const targets = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleJump = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveId(id);
  };

  return (
    <nav
      aria-label="首頁章節菱形進度導覽"
      data-testid="homepage-diamond-rail"
      className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-4 lg:flex"
    >
      {SECTIONS.map((sec) => {
        const isActive = activeId === sec.id;
        return (
          <button
            key={sec.id}
            type="button"
            onClick={() => handleJump(sec.id)}
            aria-label={`跳轉至 ${sec.label}`}
            aria-current={isActive ? 'true' : undefined}
            className="group flex cursor-pointer items-center gap-2.5 py-0.5"
          >
            <span
              className={cn(
                'font-mono text-[10px] tracking-[0.14em] transition-opacity',
                isActive
                  ? 'opacity-100 text-foreground'
                  : 'opacity-0 text-muted-foreground group-hover:opacity-100',
              )}
            >
              {sec.label}
            </span>
            <span
              className={cn(
                'block h-2.5 w-2.5 rotate-45 border transition-all duration-200',
                isActive
                  ? 'scale-125 border-transparent'
                  : 'border-border-strong/50 bg-canvas group-hover:border-foreground',
              )}
              style={
                isActive
                  ? { background: 'linear-gradient(30deg, #D99EAE 1%, #AB8BC4 100%)' }
                  : undefined
              }
            />
          </button>
        );
      })}
    </nav>
  );
}
