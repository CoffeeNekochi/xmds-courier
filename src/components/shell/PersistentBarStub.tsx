import { useEffect, useState } from 'react';
import { BRAND } from '@/lib/brand';

export function PersistentBarStub() {
  const [active, setActive] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    if (!active) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [active]);

  return (
    <aside
      aria-label="深夜 OST 電臺常駐槽（M0 骨架）"
      data-testid="persistent-shell-bar"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-sky-400/20 bg-slate-950/90 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 text-xs sm:text-sm">
        <div className="min-w-0">
          <p className="truncate font-semibold tracking-wide text-slate-100">
            {BRAND.ostSubtitle}
          </p>
          <p className="truncate text-xs text-slate-400">
            M0 常駐殼層驗證槽（M1 接入 YouTube IFrame API）
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <span
            data-testid="persistent-elapsed"
            className="font-mono text-xs text-sky-300"
          >
            {active ? `ON · ${elapsedSeconds}s` : `STANDBY · ${elapsedSeconds}s`}
          </span>
          <button
            type="button"
            onClick={() => setActive((v) => !v)}
            className="cursor-pointer rounded-md border border-sky-400/40 bg-sky-500/15 px-3 py-1 text-xs font-medium text-sky-200 transition hover:bg-sky-500/25"
          >
            {active ? '暫停模擬' : '測試跨頁常駐'}
          </button>
        </div>
      </div>
    </aside>
  );
}
