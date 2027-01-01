import { useEffect, useMemo, useState } from 'react';
import {
  CORE_MECHANICS,
  JP_UI_CHEATSHEET,
  STARTER_CHECKLIST,
  type JpUiItem,
} from '@/data/guide-data';
import { cn } from '@/lib/cn';
import type { RescuedDoc } from '@/lib/rescued';

interface GuideWorkspaceProps {
  rescuedGuides: RescuedDoc[];
}

type GuideTab = 'start' | 'jp-ui' | 'archive';

const CHECKLIST_KEY = 'xmds-guide-checklist';

export function GuideWorkspace({ rescuedGuides }: GuideWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<GuideTab>('start');
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});
  const [jpQuery, setJpQuery] = useState('');
  const [jpCategory, setJpCategory] = useState<'ALL' | JpUiItem['category']>('ALL');
  const [activeGuideSlug, setActiveGuideSlug] = useState<string>(
    rescuedGuides[0]?.slug ?? 'guide-beginner',
  );

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CHECKLIST_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          setCheckedMap(parsed);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const toggleCheck = (id: string) => {
    setCheckedMap((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        window.localStorage.setItem(CHECKLIST_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const resetChecklist = () => {
    setCheckedMap({});
    try {
      window.localStorage.removeItem(CHECKLIST_KEY);
    } catch {
      // ignore
    }
  };

  const completedCount = STARTER_CHECKLIST.filter((item) => checkedMap[item.id]).length;
  const progressPct = Math.round((completedCount / STARTER_CHECKLIST.length) * 100);

  const filteredJpUi = useMemo(() => {
    const q = jpQuery.trim().toLowerCase();
    return JP_UI_CHEATSHEET.filter((item) => {
      if (jpCategory !== 'ALL' && item.category !== jpCategory) return false;
      if (!q) return true;
      return (
        item.jp.toLowerCase().includes(q) ||
        item.zh.toLowerCase().includes(q) ||
        item.note.toLowerCase().includes(q)
      );
    });
  }, [jpCategory, jpQuery]);

  const currentRescued =
    rescuedGuides.find((g) => g.slug === activeGuideSlug) ?? rescuedGuides[0];

  return (
    <div className="space-y-6" data-testid="guide-workspace">
      {/* Top 3-Tab Switcher (2px control geometry) */}
      <div
        role="tablist"
        aria-label="新手教學功能分頁"
        className="flex flex-wrap gap-2 border-b border-border pb-4"
      >
        {[
          { id: 'start' as const, label: '01 · 雙路線導引與開荒 Checklist' },
          { id: 'jp-ui' as const, label: '02 · 日文介面翻譯小抄' },
          { id: 'archive' as const, label: `03 · 舊站搶救攻略館藏（${rescuedGuides.length} 篇）` },
        ].map((tab) => {
          const selected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              data-testid={`guide-tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'cursor-pointer rounded-[var(--radius-control)] border px-3.5 py-2 font-mono text-xs font-medium transition',
                selected
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-surface text-muted-foreground hover:border-border-strong hover:text-foreground',
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: Dual-route overview + Core Mechanics + localStorage Starter Checklist */}
      {activeTab === 'start' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="border border-primary/50 bg-surface p-5">
              <p className="font-mono text-[11px] tracking-widest uppercase text-primary">
                ROUTE A · OFFLINE BASELINE
              </p>
              <h2 className="mt-1.5 font-serif text-lg font-bold text-foreground">
                《消滅都市0.》日文離線版重溫路線
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                適合想無壓力重溫十年完整主線劇情、體驗全卡池收集與單人挑戰轉生降臨的玩家。善用本頁「日文介面翻譯小抄」與「舊站攻略」即可輕鬆跨越全日文介面門檻。
              </p>
            </div>

            <div className="border border-heritage/50 bg-surface p-5">
              <p className="font-mono text-[11px] tracking-widest uppercase text-heritage">
                ROUTE B · CO-OP COMMUNITY
              </p>
              <h2 className="mt-1.5 font-serif text-lg font-bold text-foreground">
                協力回歸・多人連線資訊路線
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                想了解社群玩家如何延續多人協力體驗與相關版本差異紀錄，請前往獨立的深夜專區查看完整說明與防機器人聯絡方式。
              </p>
              <a
                href="/coop"
                className="mt-3 inline-flex items-center font-mono text-xs text-heritage underline underline-offset-4 hover:opacity-80"
              >
                前往「協力回歸」專區 →
              </a>
            </div>
          </div>

          {/* Core Mechanics 4-card breakdown */}
          <section className="space-y-3">
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-primary">
              CORE MECHANICS // 4 ESSENTIAL SYSTEMS
            </p>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {CORE_MECHANICS.map((mech) => (
                <div key={mech.id} className="border border-border bg-surface p-4">
                  <div className="flex items-center justify-between font-mono text-[11px] text-muted-foreground">
                    <span className="text-primary">{mech.code}</span>
                    <span>{mech.jp}</span>
                  </div>
                  <h3 className="mt-1.5 font-serif text-base font-bold text-foreground">
                    {mech.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {mech.summary}
                  </p>
                  <p className="mt-2.5 border-l-2 border-flare pl-2.5 text-[11px] text-foreground/90">
                    實戰提示：{mech.tip}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* LocalStorage Starter Checklist */}
          <section className="border border-border-strong/60 bg-surface p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
              <div>
                <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-primary">
                  LOCAL CHECKLIST // SAVED IN BROWSER
                </p>
                <h2 className="mt-1 font-serif text-lg font-bold text-foreground">
                  新手／回鍋開荒進度表
                </h2>
              </div>
              <div className="flex items-center gap-3">
                <span
                  data-testid="checklist-progress"
                  className="font-mono text-xs tabular-nums text-primary"
                >
                  {completedCount} / {STARTER_CHECKLIST.length}（{progressPct}%）
                </span>
                <button
                  type="button"
                  onClick={resetChecklist}
                  className="cursor-pointer rounded-[var(--radius-control)] border border-border px-2.5 py-1 font-mono text-[11px] text-muted-foreground hover:border-border-strong hover:text-foreground"
                >
                  重設
                </button>
              </div>
            </div>

            <div className="mt-3 h-1.5 w-full bg-elevated">
              <div
                className="h-full bg-primary transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <ul className="mt-4 divide-y divide-border">
              {STARTER_CHECKLIST.map((item) => {
                const checked = Boolean(checkedMap[item.id]);
                return (
                  <li key={item.id} className="py-3">
                    <label className="flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        checked={checked}
                        data-testid={`checklist-item-${item.id}`}
                        onChange={() => toggleCheck(item.id)}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-[#6cc4e0]"
                      />
                      <span className="min-w-0">
                        <span
                          className={cn(
                            'block text-sm font-medium',
                            checked ? 'line-through text-muted-foreground' : 'text-foreground',
                          )}
                        >
                          {item.label}
                        </span>
                        <span className="mt-0.5 block text-xs text-muted-foreground">
                          {item.detail}
                        </span>
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      )}

      {/* TAB 2: Searchable JP UI Cheatsheet */}
      {activeTab === 'jp-ui' && (
        <div className="space-y-4" data-testid="jp-ui-panel">
          <div className="flex flex-wrap items-center gap-2 border border-border bg-surface p-3">
            <input
              type="search"
              value={jpQuery}
              onChange={(e) => setJpQuery(e.target.value)}
              placeholder="搜尋日文按鈕或中文功能（例如：タマシイ、覺醒、WAIT）"
              aria-label="搜尋日文介面翻譯"
              className="min-w-[200px] flex-1 rounded-[var(--radius-control)] border border-input bg-elevated px-3 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
            <div className="flex flex-wrap gap-1">
              {(['ALL', '主畫面', '編隊與念靈', '強化與進化', '戰鬥與技能'] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setJpCategory(cat)}
                    className={cn(
                      'cursor-pointer rounded-[var(--radius-control)] border px-2.5 py-1 font-mono text-[11px] transition',
                      jpCategory === cat
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-elevated text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {cat === 'ALL' ? '全部' : cat}
                  </button>
                ),
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {filteredJpUi.map((item) => (
              <div key={`${item.category}-${item.jp}`} className="border border-border bg-surface p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm font-bold text-primary">{item.jp}</span>
                  <span className="border border-border bg-elevated px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                    {item.category}
                  </span>
                </div>
                <p className="mt-1 font-serif text-sm font-bold text-foreground">{item.zh}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: 4 Rescued Legacy Wix Guides */}
      {activeTab === 'archive' && currentRescued && (
        <div className="space-y-5" data-testid="rescued-guides-panel">
          <div className="flex flex-wrap gap-2">
            {rescuedGuides.map((doc) => {
              const selected = doc.slug === currentRescued.slug;
              return (
                <button
                  key={doc.slug}
                  type="button"
                  data-testid={`rescued-guide-btn-${doc.slug}`}
                  onClick={() => setActiveGuideSlug(doc.slug)}
                  className={cn(
                    'cursor-pointer rounded-[var(--radius-control)] border px-3 py-1.5 text-xs font-medium transition',
                    selected
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-surface text-muted-foreground hover:border-border-strong hover:text-foreground',
                  )}
                >
                  {doc.title}
                </button>
              );
            })}
          </div>

          <article className="border border-border bg-surface p-5 sm:p-7">
            <header className="border-b border-border pb-4">
              <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-primary">
                RESCUED LEGACY WIX GUIDE // {currentRescued.slug.toUpperCase()}
              </p>
              <h2 className="mt-1 font-serif text-xl font-bold text-foreground sm:text-2xl">
                {currentRescued.title}
              </h2>
              <p className="mt-1.5 font-mono text-[11px] text-muted-foreground">
                原文備份來源：
                <a
                  href={currentRescued.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-border underline-offset-4 hover:text-primary"
                >
                  {currentRescued.sourceUrl}
                </a>
              </p>
            </header>

            <div className="mt-5 space-y-3 text-sm leading-[1.85] text-foreground/90">
              {currentRescued.paragraphs.map((block, idx) => {
                if (block.type === 'h2') {
                  return (
                    <h3
                      key={idx}
                      className="border-l-2 border-primary pl-3 pt-4 font-serif text-base font-bold text-foreground sm:text-lg"
                    >
                      {block.text}
                    </h3>
                  );
                }
                if (block.type === 'h3') {
                  return (
                    <h4 key={idx} className="pt-2 font-mono text-xs font-semibold text-primary">
                      {block.text}
                    </h4>
                  );
                }
                if (block.type === 'li') {
                  return (
                    <p key={idx} className="pl-3 text-xs text-muted-foreground sm:text-sm">
                      ・{block.text}
                    </p>
                  );
                }
                return <p key={idx}>{block.text}</p>;
              })}
            </div>

            {currentRescued.externalLinks.length > 0 && (
              <div className="mt-6 border-t border-border pt-4">
                <p className="font-mono text-[11px] tracking-widest uppercase text-flare">
                  EXTERNAL GUIDE LINKS PRESERVED ({currentRescued.externalLinks.length})
                </p>
                <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {currentRescued.externalLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 border border-border bg-elevated px-3 py-2 text-xs text-foreground transition hover:border-primary hover:text-primary"
                      >
                        <span className="truncate">{link.text}</span>
                        <span aria-hidden="true" className="shrink-0 font-mono">
                          ↗
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>
        </div>
      )}
    </div>
  );
}
