'use client';

import { useEffect, useMemo, useState, useRef, useSyncExternalStore } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionWeek {
  days: ContributionDay[];
}

interface GraphData {
  totalContributions: number;
  weeks: ContributionWeek[];
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// How many weeks to show based on breakpoint
const MOBILE_WEEKS = 26; // ~6 months

function getLevelColor(level: number) {
  switch (level) {
    case 1: return 'bg-emerald-200 dark:bg-emerald-950/80 border-emerald-300 dark:border-emerald-800/40';
    case 2: return 'bg-emerald-400 dark:bg-emerald-700 border-emerald-500 dark:border-emerald-600';
    case 3: return 'bg-emerald-600 dark:bg-emerald-500 border-emerald-700 dark:border-emerald-400';
    case 4: return 'bg-emerald-700 dark:bg-emerald-300 border-emerald-800 dark:border-emerald-200';
    default: return 'bg-neutral-100 dark:bg-neutral-800/60 border-neutral-200 dark:border-neutral-700/40';
  }
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

function formatRangeDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
}

function getMonthLabels(weeks: ContributionWeek[]) {
  const labels: { label: string; index: number }[] = [];
  let lastMonth = -1;
  weeks.forEach((week, i) => {
    if (!week.days.length) return;
    const month = new Date(week.days[0].date).getUTCMonth();
    if (month !== lastMonth) {
      labels.push({ label: MONTHS[month], index: i });
      lastMonth = month;
    }
  });
  return labels;
}

function subscribeMobile(onChange: () => void) {
  const query = window.matchMedia('(max-width: 639px)');
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

function getMobileSnapshot() {
  return window.matchMedia('(max-width: 639px)').matches;
}

function getServerMobileSnapshot() {
  return false;
}

function useIsMobile() {
  return useSyncExternalStore(subscribeMobile, getMobileSnapshot, getServerMobileSnapshot);
}

export function GithubGraph() {
  const [data, setData] = useState<GraphData | null>(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [hovered, setHovered] = useState<ContributionDay | null>(null);
  const isMobile = useIsMobile();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/github-graph', { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error('Contributions unavailable');
        const json: GraphData = await response.json();
        if (!Array.isArray(json.weeks) || !json.weeks.length || !Number.isInteger(json.totalContributions)) {
          throw new Error('Contributions unavailable');
        }
        if (!controller.signal.aborted) setData(json);
      })
      .catch(() => {
        if (!controller.signal.aborted) setError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  // Slice to last 26 weeks on mobile, full 52 on desktop
  const visibleWeeks = useMemo(() => data
    ? isMobile
      ? data.weeks.slice(-MOBILE_WEEKS)
      : data.weeks
    : [], [data, isMobile]);

  const monthLabels = visibleWeeks.length ? getMonthLabels(visibleWeeks) : [];
  const firstDay = visibleWeeks[0]?.days[0];
  const latestWeek = visibleWeeks[visibleWeeks.length - 1];
  const latestDay = latestWeek?.days?.[latestWeek.days.length - 1];
  const dateRange = firstDay && latestDay
    ? `${formatRangeDate(firstDay.date)} – ${formatRangeDate(latestDay.date)}`
    : '';

  // Contribution count in visible range
  const visibleContributions = visibleWeeks
    .flatMap((w) => w.days)
    .reduce((sum, d) => sum + d.count, 0);

  // Scroll to the end on mobile so recent contributions are immediately visible
  useEffect(() => {
    if (isMobile && scrollRef.current) {
      scrollRef.current.scrollLeft = scrollRef.current.scrollWidth;
    }
  }, [isMobile, visibleWeeks]);

  const handleCellClick = (day: ContributionDay) => {
    if (isMobile) {
      setHovered((prev) => (prev?.date === day.date ? null : day));
    }
  };

  return (
    <section id="github-graph" className="py-16 px-4 sm:px-8 md:px-10 max-w-[1760px] mx-auto border-t border-neutral-200 dark:border-neutral-800">
      <div className="space-y-6">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#37352f] dark:text-white">
          GitHub Activity
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#222226] p-4 sm:p-8 space-y-5 shadow-sm relative overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 min-h-[48px]">
            <div className="space-y-0.5">
              <p className="font-bold text-sm sm:text-lg text-[#37352f] dark:text-white font-mono leading-tight">
                {loading && 'Loading contributions...'}
                {error && 'Activity temporarily unavailable'}
                {data && `${(isMobile ? visibleContributions : data.totalContributions).toLocaleString()} contributions`}
              </p>
              {data && (
                <p className="text-[11px] sm:text-xs font-mono text-[#787774] dark:text-neutral-400">
                  {dateRange} · github.com/shaad4
                </p>
              )}
            </div>

            {/* Hover / Selection detail panel */}
            <AnimatePresence initial={false}>
              {hovered ? (
                <motion.div
                  key={hovered.date}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.08 }}
                  className="flex-shrink-0 text-right flex items-center gap-2"
                >
                  <div>
                    <p className="text-xs sm:text-sm font-bold text-[#37352f] dark:text-white font-mono">
                      {hovered.count === 0
                        ? 'No contributions'
                        : `${hovered.count} contribution${hovered.count !== 1 ? 's' : ''}`}
                    </p>
                    <p className="text-[10px] sm:text-xs font-mono text-[#787774] dark:text-neutral-400 mt-0.5">
                      {formatDate(hovered.date)}
                    </p>
                  </div>
                  {isMobile && (
                    <button
                      onClick={() => setHovered(null)}
                      className="p-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-[#787774] dark:text-neutral-400 hover:text-black dark:hover:text-white text-xs transition-colors"
                      aria-label="Clear selection"
                    >
                      ✕
                    </button>
                  )}
                </motion.div>
              ) : (
                <motion.p
                  key="hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.1 }}
                  className="text-[10px] sm:text-xs font-mono text-[#787774]/60 dark:text-neutral-600 self-center text-right"
                >
                  {data && (isMobile ? 'Tap a cell for details' : 'Hover a cell to see details')}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Loading skeleton */}
          {loading && (
            <div className="w-full">
              <div className="grid grid-flow-col grid-rows-7 gap-1.5 sm:gap-2">
                {Array.from({ length: (isMobile ? MOBILE_WEEKS : 52) * 7 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-5 h-5 sm:w-5 sm:h-5 rounded-md bg-neutral-100 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-700/40 animate-pulse"
                  />
                ))}
              </div>
            </div>
          )}

          {/* Error state */}
          {error && !loading && (
            <div className="py-8 text-center text-sm font-mono text-[#787774] dark:text-neutral-400 space-y-2">
              <p>GitHub’s contribution calendar couldn’t be loaded. View my activity using the profile link below.</p>
            </div>
          )}

          {/* Heatmap grid */}
          {data && !loading && (
            <div className="w-full">
              <div
                ref={scrollRef}
                className="overflow-x-auto pb-2 scrollbar-none space-y-2 sm:space-y-3"
              >
                {/* Month labels */}
                <div
                  className="relative h-4 sm:h-5 min-w-max sm:min-w-0"
                  style={{
                    width: isMobile ? `${visibleWeeks.length * 28 - 6}px` : '100%',
                  }}
                >
                  {monthLabels.map(({ label, index }) => (
                    <span
                      key={`${label}-${index}`}
                      className="absolute text-[10px] sm:text-xs font-mono text-[#787774] dark:text-neutral-400 tracking-wide"
                      style={{ left: isMobile ? `${index * 28}px` : `calc(${index / visibleWeeks.length * 100}% + ${index / visibleWeeks.length * 8}px)` }}
                    >
                      {label}
                    </span>
                  ))}
                </div>

                {/* Grid — larger scrollable 22px cells on mobile, fluid/fixed on desktop */}
                <div
                  className="grid grid-flow-col grid-rows-7 gap-1.5 sm:gap-2 min-w-max sm:min-w-0"
                  style={{
                    gridTemplateColumns: isMobile
                      ? `repeat(${visibleWeeks.length}, 22px)`
                      : `repeat(${visibleWeeks.length}, minmax(0, 1fr))`,
                  }}
                  onMouseLeave={() => {
                    if (!isMobile) setHovered(null);
                  }}
                >
                  {visibleWeeks.map((week, wIndex) =>
                    week.days.map((day, dIndex) => (
                      <div
                        key={`${wIndex}-${dIndex}`}
                        style={{ gridColumn: wIndex + 1, gridRow: new Date(day.date).getUTCDay() + 1 }}
                        title={`${day.count} contribution${day.count === 1 ? '' : 's'} on ${formatDate(day.date)}`}
                        role="img"
                        aria-label={`${day.count} contribution${day.count === 1 ? '' : 's'} on ${formatDate(day.date)}`}
                        onClick={() => handleCellClick(day)}
                        onMouseEnter={() => {
                          if (!isMobile) setHovered(day);
                        }}
                        className={`w-5.5 h-5.5 sm:w-auto sm:h-auto aspect-square rounded-[4px] sm:rounded-md border transition-all duration-75 cursor-pointer sm:cursor-default
                          ${getLevelColor(day.level)}
                          ${hovered?.date === day.date
                            ? 'ring-2 ring-neutral-900 dark:ring-white ring-offset-1 ring-offset-white dark:ring-offset-[#222226] z-20 brightness-110 shadow-sm'
                            : 'hover:brightness-105'
                          }
                        `}
                      />
                    ))
                  )}
                </div>
              </div>

              {/* Legend */}
              <div className="flex items-center justify-end gap-1.5 sm:gap-2 pt-2">
                <span className="text-[10px] sm:text-[11px] font-mono text-[#787774] dark:text-neutral-400 mr-1">Less</span>
                {[0, 1, 2, 3, 4].map((l) => (
                  <div key={l} className={`aspect-square w-3.5 sm:w-5 rounded-[3px] sm:rounded-md border ${getLevelColor(l)}`} />
                ))}
                <span className="text-[10px] sm:text-[11px] font-mono text-[#787774] dark:text-neutral-400 ml-1">More</span>
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="border-t border-neutral-200 dark:border-neutral-800 pt-4 flex items-center justify-between text-[10px] sm:text-xs text-[#787774] dark:text-neutral-400 font-mono">
            <a
              href="https://github.com/shaad4"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#37352f] dark:hover:text-white transition-colors"
            >
              @shaad4 ↗
            </a>
            <span>{data ? (isMobile ? 'Last 26 weeks' : dateRange) : 'Code & experiments'}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
