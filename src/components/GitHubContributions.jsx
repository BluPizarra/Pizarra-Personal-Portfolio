import { useCallback, useEffect, useMemo, useState } from 'react';
import { PROFILE } from '../data/profile';
import Button from './ui/Button';

const PERIOD_OPTIONS = [
  { id: 'last', label: 'Last Year' },
  { id: '2026', label: '2026' },
  { id: '2025', label: '2025' },
];

const MONTH_LABELS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const LEVEL_CLASSES = [
  'bg-[var(--surface-alt)] border border-[var(--border)]',
  'bg-[#9be9a8] dark:bg-[#0e4429]',
  'bg-[#40c463] dark:bg-[#006d32]',
  'bg-[#30a14e] dark:bg-[#26a641]',
  'bg-[#216e39] dark:bg-[#39d353]',
];

const buildWeeks = (contributions) => {
  if (!Array.isArray(contributions) || contributions.length === 0) return [];
  const sorted = [...contributions].sort((a, b) => a.date.localeCompare(b.date));
  const firstDay = new Date(`${sorted[0].date}T00:00:00`).getDay();
  const padded = [
    ...Array.from({ length: firstDay }, () => null),
    ...sorted,
  ];
  const weeks = [];
  for (let i = 0; i < padded.length; i += 7) {
    weeks.push(padded.slice(i, i + 7));
  }
  return weeks;
};

const GitHubContributions = () => {
  const [period, setPeriod] = useState('last');
  const [status, setStatus] = useState('loading');
  const [errorMsg, setErrorMsg] = useState('');
  const [data, setData] = useState({ total: {}, contributions: [] });
  const [hoveredCell, setHoveredCell] = useState(null);

  const fetchContributions = useCallback(async (selectedPeriod) => {
    setStatus('loading');
    setErrorMsg('');
    try {
      const response = await fetch(
        `https://github-contributions-api.jogruber.de/v4/BluPizarra?y=${selectedPeriod}`
      );
      if (!response.ok) {
        throw new Error(`Contributions API returned ${response.status}`);
      }
      const json = await response.json();
      setData({
        total: json.total || {},
        contributions: Array.isArray(json.contributions) ? json.contributions : [],
      });
      setStatus('ready');
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Could not load contribution graph.'
      );
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    fetchContributions(period);
  }, [period, fetchContributions]);

  const weeks = useMemo(() => buildWeeks(data.contributions), [data.contributions]);

  const totalCount = useMemo(() => {
    if (period === 'last') {
      return (
        data.total.lastYear ??
        data.contributions.reduce((sum, item) => sum + (item.count || 0), 0)
      );
    }
    return (
      data.total[period] ??
      data.contributions.reduce((sum, item) => sum + (item.count || 0), 0)
    );
  }, [data, period]);

  const monthMarkers = useMemo(() => {
    const markers = [];
    let lastMonth = -1;
    weeks.forEach((week, weekIdx) => {
      const firstValid = week.find(Boolean);
      if (!firstValid) return;
      const m = new Date(`${firstValid.date}T00:00:00`).getMonth();
      if (m !== lastMonth) {
        markers.push({ weekIdx, label: MONTH_LABELS[m] });
        lastMonth = m;
      }
    });
    return markers;
  }, [weeks]);

  return (
    <section
      aria-labelledby="github-contrib-heading"
      className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
        <div>
          <h2
            id="github-contrib-heading"
            className="text-xl font-bold text-[var(--heading)]"
          >
            GitHub Contributions
          </h2>
          <p className="mt-0.5 font-mono text-xs text-[var(--text-muted)] tabular-nums">
            {status === 'ready'
              ? `${totalCount} contributions ${period === 'last' ? 'in the last year' : `in ${period}`} (@BluPizarra)`
              : status === 'loading'
                ? 'Loading live contribution calendar...'
                : 'Live calendar unavailable'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Select contribution year">
          {PERIOD_OPTIONS.map((opt) => {
            const active = period === opt.id;
            return (
              <Button
                key={opt.id}
                variant={active ? 'primary' : 'outline'}
                size="sm"
                aria-pressed={active}
                onClick={() => setPeriod(opt.id)}
              >
                {opt.label}
              </Button>
            );
          })}
        </div>
      </div>

      {status === 'loading' && (
        <div
          role="status"
          className="mt-4 rounded-md border border-[var(--border)] bg-[var(--bg)] p-6 text-center text-sm text-[var(--text-muted)]"
        >
          Syncing daily commits and repository activity from GitHub...
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-md border border-[var(--danger-border)] bg-[var(--danger-bg)] p-4 text-sm text-[var(--danger-text)]"
        >
          <span>Unable to fetch live contribution graph ({errorMsg}).</span>
          <Button variant="outline" size="sm" onClick={() => fetchContributions(period)}>
            Retry
          </Button>
        </div>
      )}

      {status === 'ready' && weeks.length > 0 && (
        <div className="mt-4 space-y-3">
          <div className="overflow-x-auto pb-2">
            <div className="inline-block min-w-max">
              <div
                className="mb-1.5 ml-8 grid gap-[3px] font-mono text-[10px] text-[var(--text-muted)]"
                style={{ gridTemplateColumns: `repeat(${weeks.length}, 12px)` }}
              >
                {weeks.map((_, idx) => {
                  const found = monthMarkers.find((m) => m.weekIdx === idx);
                  return (
                    <span key={idx} className="whitespace-nowrap">
                      {found ? found.label : ''}
                    </span>
                  );
                })}
              </div>

              <div className="flex items-start gap-2">
                <div className="grid grid-rows-7 gap-[3px] pr-1 font-mono text-[10px] leading-[12px] text-[var(--text-muted)]">
                  <span className="h-[12px]" aria-hidden="true" />
                  <span className="h-[12px]">Mon</span>
                  <span className="h-[12px]" aria-hidden="true" />
                  <span className="h-[12px]">Wed</span>
                  <span className="h-[12px]" aria-hidden="true" />
                  <span className="h-[12px]">Fri</span>
                  <span className="h-[12px]" aria-hidden="true" />
                </div>

                <div
                  className="grid gap-[3px]"
                  style={{ gridTemplateColumns: `repeat(${weeks.length}, 12px)` }}
                  role="grid"
                  aria-label="Daily GitHub contribution calendar"
                >
                  {weeks.map((week, wIdx) => (
                    <div key={wIdx} className="grid grid-rows-7 gap-[3px]">
                      {Array.from({ length: 7 }, (_, dIdx) => {
                        const cell = week[dIdx];
                        if (!cell) {
                          return <span key={dIdx} className="h-[12px] w-[12px]" />;
                        }
                        const lvl = Math.min(Math.max(cell.level || 0, 0), 4);
                        return (
                          <button
                            key={cell.date}
                            type="button"
                            aria-label={`${cell.count} contributions on ${cell.date}`}
                            title={`${cell.count} contributions on ${cell.date}`}
                            onMouseEnter={() => setHoveredCell(cell)}
                            onFocus={() => setHoveredCell(cell)}
                            className={`h-[12px] w-[12px] rounded-[2px] ${LEVEL_CLASSES[lvl]}`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3 text-xs text-[var(--text-muted)]">
            <span className="font-mono">
              {hoveredCell
                ? `${hoveredCell.count} contribution${hoveredCell.count === 1 ? '' : 's'} on ${hoveredCell.date}`
                : 'Hover or focus a day square to inspect activity'}
            </span>

            <div className="flex items-center gap-1.5 font-mono">
              <span>Less</span>
              {LEVEL_CLASSES.map((cls, idx) => (
                <span
                  key={idx}
                  className={`inline-block h-3 w-3 rounded-[2px] ${cls}`}
                  aria-hidden="true"
                />
              ))}
              <span>More</span>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="ml-3 font-semibold text-[var(--heading)] underline underline-offset-4"
              >
                GitHub Profile
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default GitHubContributions;
