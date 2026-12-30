import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, Flame, GitCommitHorizontal, Github, Trophy } from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import {
  GITHUB_SNAPSHOT,
  LEETCODE_SNAPSHOT,
  buildHeatmapWeeks,
  type HeatmapDay,
} from '../data/activity';

function getIntensityClass(count: number, variant: 'github' | 'leetcode'): string {
  if (count < 0) return 'bg-transparent';
  if (count === 0) return 'bg-slate-800/55 border border-slate-700/25';

  if (variant === 'github') {
    if (count === 1) return 'bg-sky-900/80 border border-sky-700/35';
    if (count <= 3) return 'bg-sky-600/80 border border-sky-400/30';
    if (count <= 6) return 'bg-sky-400/90 border border-sky-200/40';
    return 'bg-sky-200 border border-white/50 shadow-[0_0_8px_rgba(125,211,252,0.55)]';
  }

  // LeetCode — muted emerald/teal harmonizing with cosmic dark palette
  if (count === 1) return 'bg-emerald-950/90 border border-emerald-700/35';
  if (count === 2) return 'bg-emerald-700/85 border border-emerald-500/35';
  if (count <= 4) return 'bg-emerald-500/90 border border-emerald-300/40';
  return 'bg-emerald-300 border border-emerald-100/55 shadow-[0_0_8px_rgba(52,211,153,0.5)]';
}

interface HeatmapGridProps {
  counts: Record<string, number>;
  endDate: string;
  variant: 'github' | 'leetcode';
  label: string;
}

function HeatmapGrid({ counts, endDate, variant, label }: HeatmapGridProps) {
  const [hovered, setHovered] = useState<HeatmapDay | null>(null);
  const weeks = useMemo(() => buildHeatmapWeeks(counts, endDate, 34), [counts, endDate]);

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-2 text-[11px] font-mono">
        <span className="text-slate-400 truncate">
          {hovered && hovered.count >= 0 ? (
            <>
              <span className={variant === 'github' ? 'text-sky-200' : 'text-emerald-300'}>
                {hovered.count} {label}
              </span>{' '}
              on {hovered.date}
            </>
          ) : (
            'Hover a square for daily details'
          )}
        </span>
        <div className="flex shrink-0 items-center gap-1 text-[10px] text-slate-500">
          <span>Less</span>
          {[0, 1, 2, 4, 7].map((lvl) => (
            <span
              key={lvl}
              className={`h-2.5 w-2.5 rounded-[2px] ${getIntensityClass(lvl, variant)}`}
            />
          ))}
          <span>More</span>
        </div>
      </div>

      <div className="overflow-x-auto pb-1">
        <div className="inline-flex gap-[3px] min-w-max">
          {weeks.map((week, wIdx) => (
            <div key={wIdx} className="flex flex-col gap-[3px]">
              {week.map((day) => (
                <div
                  key={day.date}
                  onMouseEnter={() => day.count >= 0 && setHovered(day)}
                  onMouseLeave={() => setHovered(null)}
                  title={day.count >= 0 ? `${day.date}: ${day.count} ${label}` : undefined}
                  className={`h-[10px] w-[10px] sm:h-[11px] sm:w-[11px] rounded-[2px] transition-transform duration-150 ${
                    day.count >= 0 ? 'hover:scale-125 cursor-default' : ''
                  } ${getIntensityClass(day.count, variant)}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ActivitySection() {
  const [ghData, setGhData] = useState({
    totalContributions: GITHUB_SNAPSHOT.totalContributions,
    activeDays: GITHUB_SNAPSHOT.activeDays,
    maxStreak: GITHUB_SNAPSHOT.maxStreak,
    heatmapCounts: GITHUB_SNAPSHOT.heatmapCounts as Record<string, number>,
    endDate: GITHUB_SNAPSHOT.endDate,
  });

  // Silently refresh GitHub contribution heatmap when online (keeps snapshot fallback if offline/blocked)
  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_SNAPSHOT.username}?y=last`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!json?.contributions?.length) return;
        const map: Record<string, number> = {};
        let maxStreak = 0;
        let cur = 0;
        for (const day of json.contributions) {
          if (day.count > 0) {
            map[day.date] = day.count;
            cur += 1;
            if (cur > maxStreak) maxStreak = cur;
          } else {
            cur = 0;
          }
        }
        setGhData({
          totalContributions: json.total?.lastYear ?? Object.values(map).reduce((a, b) => a + b, 0),
          activeDays: Object.keys(map).length,
          maxStreak,
          heatmapCounts: map,
          endDate: json.contributions[json.contributions.length - 1].date,
        });
      })
      .catch(() => {
        /* Fallback snapshot stays rendered cleanly */
      });
    return () => controller.abort();
  }, []);

  const lcTotal = LEETCODE_SNAPSHOT.totalSolved;
  const easyPct = Math.round((LEETCODE_SNAPSHOT.easySolved / lcTotal) * 100);
  const medPct = Math.round((LEETCODE_SNAPSHOT.mediumSolved / lcTotal) * 100);
  const hardPct = Math.round((LEETCODE_SNAPSHOT.hardSolved / lcTotal) * 100);

  return (
    <section id="activity" className="relative py-20 sm:py-28 border-t border-slate-400/10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-sky-300/90">
            03 / Engineering Activity
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white">
            GitHub &amp; LeetCode Consistency
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400">
            Real contribution heatmaps, language distribution, recent commits, and problem-solving
            metrics synced from my public developer profiles.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* GitHub Activity Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="glass-panel glass-panel-hover h-full rounded-2xl p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-300/22 bg-sky-300/10 text-sky-200">
                      <Github className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-white">GitHub Contributions</h3>
                      <p className="font-mono text-[11px] text-slate-400">
                        @{GITHUB_SNAPSHOT.username}
                      </p>
                    </div>
                  </div>
                  <a
                    href={GITHUB_SNAPSHOT.profileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-slate-400/18 bg-slate-900/65 px-3 py-1 font-mono text-[10px] text-slate-200 transition hover:border-sky-300/45 hover:text-white"
                  >
                    <span>Profile</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>

                {/* Compact KPI strip */}
                <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="rounded-xl border border-slate-400/12 bg-slate-900/55 px-3 py-2.5">
                    <p className="text-lg font-bold text-white">{ghData.totalContributions}</p>
                    <p className="font-mono text-[10px] text-slate-400">Contributions</p>
                  </div>
                  <div className="rounded-xl border border-slate-400/12 bg-slate-900/55 px-3 py-2.5">
                    <p className="text-lg font-bold text-white">{GITHUB_SNAPSHOT.publicRepos}</p>
                    <p className="font-mono text-[10px] text-slate-400">Public Repos</p>
                  </div>
                  <div className="rounded-xl border border-slate-400/12 bg-slate-900/55 px-3 py-2.5">
                    <p className="text-lg font-bold text-sky-200">{ghData.maxStreak}d</p>
                    <p className="font-mono text-[10px] text-slate-400">Max Streak</p>
                  </div>
                  <div className="rounded-xl border border-slate-400/12 bg-slate-900/55 px-3 py-2.5">
                    <p className="text-lg font-bold text-white">{ghData.activeDays}</p>
                    <p className="font-mono text-[10px] text-slate-400">Active Days</p>
                  </div>
                </div>

                {/* Contribution Heatmap */}
                <div className="mt-6 rounded-xl border border-slate-400/12 bg-[#050a14]/75 p-4">
                  <HeatmapGrid
                    counts={ghData.heatmapCounts}
                    endDate={ghData.endDate}
                    variant="github"
                    label="contributions"
                  />
                </div>

                {/* Top Languages Stacked Bar */}
                <div className="mt-6">
                  <div className="mb-2 flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>Top Languages</span>
                    <span>By repository code share</span>
                  </div>
                  <div className="flex h-2 w-full overflow-hidden rounded-full bg-slate-800/80">
                    {GITHUB_SNAPSHOT.languages.map((lang) => (
                      <div
                        key={lang.name}
                        style={{ width: `${lang.pct}%`, backgroundColor: lang.color }}
                        title={`${lang.name}: ${lang.pct}%`}
                        className="h-full transition-all"
                      />
                    ))}
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5">
                    {GITHUB_SNAPSHOT.languages.map((lang) => (
                      <span
                        key={lang.name}
                        className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-slate-300"
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: lang.color }}
                        />
                        <span>{lang.name}</span>
                        <span className="text-slate-500">{lang.pct}%</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Recent Commits Feed */}
                <div className="mt-6 border-t border-slate-400/12 pt-4">
                  <div className="mb-2.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                    <GitCommitHorizontal className="h-3.5 w-3.5 text-sky-300" />
                    <span>Recent Commits</span>
                  </div>
                  <div className="space-y-2">
                    {GITHUB_SNAPSHOT.recentCommits.slice(0, 4).map((commit) => (
                      <a
                        key={commit.sha}
                        href={commit.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-start justify-between gap-3 rounded-lg px-2 py-1.5 transition hover:bg-slate-800/45"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-xs text-slate-200 group-hover:text-sky-100">
                            {commit.msg}
                          </p>
                          <p className="mt-0.5 font-mono text-[10px] text-slate-500">
                            {commit.repo} · {commit.sha}
                          </p>
                        </div>
                        <span className="shrink-0 font-mono text-[10px] text-slate-500">
                          {commit.date}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* LeetCode Stats Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <SpotlightCard className="glass-panel glass-panel-hover h-full rounded-2xl p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-400/22 bg-emerald-400/10 text-emerald-300">
                      <Code2 className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-white">LeetCode DSA</h3>
                      <p className="font-mono text-[11px] text-slate-400">
                        @{LEETCODE_SNAPSHOT.username}
                      </p>
                    </div>
                  </div>
                  <a
                    href={LEETCODE_SNAPSHOT.profileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-slate-400/18 bg-slate-900/65 px-3 py-1 font-mono text-[10px] text-slate-200 transition hover:border-emerald-400/45 hover:text-white"
                  >
                    <span>Profile</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>

                {/* Big solved total + ranking */}
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-400/12 bg-slate-900/55 p-3.5">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-2xl font-bold text-white">
                        {LEETCODE_SNAPSHOT.totalSolved}
                      </span>
                      <span className="font-mono text-[10px] text-emerald-300">SOLVED</span>
                    </div>
                    <p className="mt-1 font-mono text-[10px] text-slate-400">
                      {LEETCODE_SNAPSHOT.totalSubmissions} total submissions
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-400/12 bg-slate-900/55 p-3.5">
                    <div className="flex items-center gap-1.5">
                      <Trophy className="h-4 w-4 text-sky-300" />
                      <span className="text-lg font-bold text-white">
                        #{LEETCODE_SNAPSHOT.ranking.toLocaleString()}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[10px] text-slate-400">Global Ranking</p>
                  </div>
                </div>

                {/* Streak & active days */}
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-2.5 rounded-xl border border-slate-400/12 bg-slate-900/50 px-3 py-2.5">
                    <Flame className="h-4 w-4 text-amber-300/90" />
                    <div>
                      <p className="text-sm font-bold text-white">
                        {LEETCODE_SNAPSHOT.maxStreak} Days
                      </p>
                      <p className="font-mono text-[10px] text-slate-400">Max Streak</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-xl border border-slate-400/12 bg-slate-900/50 px-3 py-2.5">
                    <Code2 className="h-4 w-4 text-emerald-300" />
                    <div>
                      <p className="text-sm font-bold text-white">
                        {LEETCODE_SNAPSHOT.activeDays} Days
                      </p>
                      <p className="font-mono text-[10px] text-slate-400">Active Days</p>
                    </div>
                  </div>
                </div>

                {/* Easy / Medium / Hard Breakdown */}
                <div className="mt-6 space-y-3.5">
                  <div>
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="font-medium text-emerald-300">Easy</span>
                      <span className="font-mono text-[11px] text-slate-300">
                        {LEETCODE_SNAPSHOT.easySolved} <span className="text-slate-500">({easyPct}%)</span>
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800/80">
                      <div
                        className="h-full rounded-full bg-emerald-400/85"
                        style={{ width: `${easyPct}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="font-medium text-amber-200">Medium</span>
                      <span className="font-mono text-[11px] text-slate-300">
                        {LEETCODE_SNAPSHOT.mediumSolved} <span className="text-slate-500">({medPct}%)</span>
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800/80">
                      <div
                        className="h-full rounded-full bg-amber-300/85"
                        style={{ width: `${medPct}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="font-medium text-rose-300">Hard</span>
                      <span className="font-mono text-[11px] text-slate-300">
                        {LEETCODE_SNAPSHOT.hardSolved} <span className="text-slate-500">({hardPct}%)</span>
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800/80">
                      <div
                        className="h-full rounded-full bg-rose-400/85"
                        style={{ width: `${hardPct}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Submission Heatmap */}
                <div className="mt-6 rounded-xl border border-slate-400/12 bg-[#050a14]/75 p-4">
                  <HeatmapGrid
                    counts={LEETCODE_SNAPSHOT.heatmapCounts}
                    endDate={LEETCODE_SNAPSHOT.endDate}
                    variant="leetcode"
                    label="submissions"
                  />
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
