import { useEffect, useMemo, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { HiChevronDown } from 'react-icons/hi';
import { useAuth } from '../../hooks/useAuth';
import { getGithubContributions, getLeetcodeCalendar } from '../../services/statsService';
import Skeleton from '../ui/Skeleton';

const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// GitHub-style 5-level intensity, bucketed by count rather than a fixed
// scale so it still looks right whether the max day is 3 commits or 30.
function levelFor(count, max) {
  if (count <= 0) return 0;
  if (max <= 4) return count; // small ranges: 1 count = 1 level
  const ratio = count / max;
  if (ratio > 0.75) return 4;
  if (ratio > 0.5) return 3;
  if (ratio > 0.25) return 2;
  return 1;
}

const LEVEL_OPACITY = [0.08, 0.3, 0.5, 0.7, 1];

// Builds a Sun-Sat week grid (like GitHub's calendar) from a flat
// {date, count} list, plus month label positions.
function buildWeeks(calendar) {
  if (!calendar?.length) return { weeks: [], monthLabels: [] };
  const byDate = new Map(calendar.map((d) => [d.date, d.count]));
  const dates = calendar.map((d) => new Date(d.date)).sort((a, b) => a - b);
  const start = dates[0];
  const end = dates[dates.length - 1];

  // Pad to the preceding Sunday so weeks line up in columns.
  const gridStart = new Date(start);
  gridStart.setDate(gridStart.getDate() - gridStart.getDay());

  const weeks = [];
  const monthLabels = [];
  let cursor = new Date(gridStart);
  let lastMonth = -1;
  let col = 0;

  while (cursor <= end) {
    const week = [];
    for (let i = 0; i < 7; i++) {
      const iso = cursor.toISOString().slice(0, 10);
      week.push({ date: iso, count: byDate.get(iso) || 0, inRange: cursor >= start && cursor <= end });
      if (cursor.getMonth() !== lastMonth && cursor.getDate() <= 7) {
        monthLabels.push({ col, label: MONTH_LABELS[cursor.getMonth()] });
        lastMonth = cursor.getMonth();
      }
      cursor.setDate(cursor.getDate() + 1);
    }
    weeks.push(week);
    col++;
  }
  return { weeks, monthLabels };
}

export default function ContributionHeatmap() {
  const { user } = useAuth();
  const [platform, setPlatform] = useState('github');
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;
    function handleClick(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    }
    function handleKey(e) {
      if (e.key === 'Escape') setMenuOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, [menuOpen]);

  const username = platform === 'github' ? user?.githubUsername : user?.leetcodeUsername;
  const fetcher = platform === 'github' ? getGithubContributions : getLeetcodeCalendar;

  const { data, isLoading, isError, error } = useQuery({
    queryKey: [`${platform}-calendar`, username],
    queryFn: () => fetcher(username),
    enabled: !!username,
    retry: false,
  });

  const { weeks, monthLabels } = useMemo(() => buildWeeks(data?.calendar), [data]);
  const maxCount = useMemo(() => Math.max(1, ...(data?.calendar || []).map((d) => d.count)), [data]);
  const total = platform === 'github' ? data?.totalContributions : data?.totalSubmissions;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          {data ? (
            <p className="text-sm">
              <span className="font-bold text-base">{total ?? 0}</span>{' '}
              <span className="text-muted">{platform === 'github' ? 'contributions' : 'submissions'} in the past year</span>
            </p>
          ) : (
            <p className="text-xs font-mono uppercase tracking-wider text-muted">Contribution activity</p>
          )}
          {data && (
            <p className="text-xs text-faint font-mono mt-1">
              Total active days: {data.totalActiveDays} &nbsp;·&nbsp; Max streak: {data.maxStreak}
            </p>
          )}
        </div>

        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="flex items-center gap-1.5 text-xs font-mono bg-card2 border border-hair rounded-full px-3 py-1.5 text-muted hover:text-white transition-colors"
          >
            {platform === 'github' ? 'GitHub' : 'LeetCode'} <HiChevronDown size={14} />
          </button>
          {menuOpen && (
            <div className="absolute right-0 mt-2 w-32 bg-card2 border border-hair rounded-xl overflow-hidden z-10 text-xs font-mono">
              <button
                onClick={() => { setPlatform('github'); setMenuOpen(false); }}
                className={`w-full text-left px-3 py-2 hover:bg-white/5 ${platform === 'github' ? 'text-white' : 'text-muted'}`}
              >
                GitHub
              </button>
              <button
                onClick={() => { setPlatform('leetcode'); setMenuOpen(false); }}
                className={`w-full text-left px-3 py-2 hover:bg-white/5 ${platform === 'leetcode' ? 'text-white' : 'text-muted'}`}
              >
                LeetCode
              </button>
            </div>
          )}
        </div>
      </div>

      {!username && (
        <p className="text-muted text-sm">
          Add your {platform === 'github' ? 'GitHub' : 'LeetCode'} username in Settings to see this calendar.
        </p>
      )}

      {isLoading && username && <Skeleton className="h-28" />}

      {isError && (
        <p className="text-muted text-sm">
          {error?.response?.data?.message || `Couldn't load ${platform} contribution data.`}
        </p>
      )}

      {data && weeks.length > 0 && (
        <div className="overflow-x-auto">
          <div className="inline-block min-w-full">
            <div className="flex gap-[3px] relative" style={{ paddingLeft: 2 }}>
              {weeks.map((week, wi) => (
                <div key={wi} className="flex flex-col gap-[3px]">
                  {week.map((day, di) => (
                    <div
                      key={di}
                      title={day.inRange ? `${day.count} on ${day.date}` : ''}
                      className="rounded-[2px]"
                      style={{
                        width: 11,
                        height: 11,
                        background: day.inRange ? `rgba(255,255,255,${LEVEL_OPACITY[levelFor(day.count, maxCount)]})` : 'rgba(255,255,255,.03)',
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>
            <div className="flex gap-[3px] mt-2 text-[10px] text-faint font-mono relative" style={{ paddingLeft: 2 }}>
              {weeks.map((_, wi) => {
                const m = monthLabels.find((ml) => ml.col === wi);
                return <div key={wi} style={{ width: 11 }}>{m ? m.label : ''}</div>;
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
