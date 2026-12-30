export interface HeatmapDay {
  date: string;
  count: number;
}

export interface LanguageSlice {
  name: string;
  pct: number;
  color: string;
}

export interface CommitEntry {
  repo: string;
  sha: string;
  msg: string;
  date: string;
  url: string;
}

export const GITHUB_SNAPSHOT = {
  username: 'AnandPatekhede16',
  profileUrl: 'https://github.com/AnandPatekhede16',
  publicRepos: 20,
  totalContributions: 291,
  activeDays: 88,
  maxStreak: 30,
  endDate: '2026-12-30',
  languages: [
  {
    "name": "TypeScript",
    "pct": 32.8,
    "color": "#38bdf8"
  },
  {
    "name": "HTML",
    "pct": 20.8,
    "color": "#64748b"
  },
  {
    "name": "CSS",
    "pct": 13.5,
    "color": "#94a3b8"
  },
  {
    "name": "Java",
    "pct": 12.4,
    "color": "#93c5fd"
  },
  {
    "name": "Python",
    "pct": 11.8,
    "color": "#7dd3fc"
  },
  {
    "name": "Kotlin",
    "pct": 8.7,
    "color": "#a5b4fc"
  }
],
  recentCommits: [
  {
    "repo": "DSA_leetcode",
    "sha": "111eeb0",
    "msg": "Time: 438 ms (31.58%) | Memory: 153 MB (81.58%) - LeetSync",
    "date": "2026-12-29",
    "url": "https://github.com/AnandPatekhede16/DSA_leetcode/commit/111eeb0a71ffe25b4f8a565701c1db9b5798f7ce"
  },
  {
    "repo": "DSA_leetcode",
    "sha": "2ecdb1d",
    "msg": "Added README.md file for Maximum Profit from Valid Topological Order in DAG",
    "date": "2026-12-29",
    "url": "https://github.com/AnandPatekhede16/DSA_leetcode/commit/2ecdb1da6d76b6affc9c640a95067a131cb8bd2c"
  },
  {
    "repo": "Youtube-Chatbot_RAG",
    "sha": "d201437",
    "msg": "docs: add live deployment link, cloud setup guide, and author credits",
    "date": "2026-12-29",
    "url": "https://github.com/AnandPatekhede16/Youtube-Chatbot_RAG/commit/d2014375d8bb2ccc3b6422ae6f01309e3af63fae"
  },
  {
    "repo": "Youtube-Chatbot_RAG",
    "sha": "1cb6734",
    "msg": "security: stop pre-filling server API keys in Streamlit inputs and pin dependencies",
    "date": "2026-12-29",
    "url": "https://github.com/AnandPatekhede16/Youtube-Chatbot_RAG/commit/1cb6734b4c49bc3c86559d837deebf4ca6038946"
  },
  {
    "repo": "RepoLens",
    "sha": "e99d3c7",
    "msg": "docs: add live demo and backend health links to README",
    "date": "2026-12-28",
    "url": "https://github.com/AnandPatekhede16/RepoLens/commit/e99d3c7e0ceb3c7709b9018ff238d286cddec4a7"
  }
],
  // Non-zero contribution dates from github.com/AnandPatekhede16 (last 12 months)
  heatmapCounts: {"2026-04-14": 4, "2026-04-15": 4, "2026-04-16": 2, "2026-04-18": 4, "2026-04-28": 2, "2026-05-17": 6, "2026-07-02": 1, "2026-07-07": 1, "2026-08-22": 4, "2026-08-31": 5, "2026-09-01": 4, "2026-09-02": 4, "2026-09-03": 1, "2026-09-04": 2, "2026-09-05": 6, "2026-09-06": 2, "2026-09-07": 2, "2026-09-08": 1, "2026-09-09": 1, "2026-09-10": 2, "2026-09-11": 3, "2026-09-12": 2, "2026-09-13": 2, "2026-09-14": 1, "2026-09-15": 2, "2026-09-16": 1, "2026-09-17": 4, "2026-09-18": 1, "2026-09-19": 4, "2026-09-21": 2, "2026-09-23": 1, "2026-09-26": 2, "2026-09-28": 5, "2026-09-29": 7, "2026-09-30": 1, "2026-10-01": 3, "2026-10-02": 3, "2026-10-03": 5, "2026-10-04": 5, "2026-10-05": 1, "2026-10-06": 1, "2026-10-07": 3, "2026-10-08": 2, "2026-10-09": 4, "2026-10-10": 10, "2026-10-11": 2, "2026-10-12": 4, "2026-10-13": 3, "2026-10-14": 4, "2026-10-15": 3, "2026-10-16": 6, "2026-10-17": 2, "2026-10-18": 4, "2026-10-19": 4, "2026-10-20": 7, "2026-10-21": 2, "2026-10-22": 8, "2026-10-23": 13, "2026-10-24": 8, "2026-10-25": 4, "2026-10-26": 4, "2026-10-27": 1, "2026-10-29": 2, "2026-10-30": 1, "2026-10-31": 2, "2026-11-01": 2, "2026-11-02": 1, "2026-11-03": 1, "2026-11-04": 1, "2026-11-06": 2, "2026-11-07": 2, "2026-11-09": 2, "2026-11-10": 1, "2026-11-11": 5, "2026-11-22": 2, "2026-11-23": 1, "2026-11-24": 4, "2026-11-25": 4, "2026-11-26": 1, "2026-11-27": 2, "2026-12-22": 10, "2026-12-23": 6, "2026-12-24": 8, "2026-12-25": 3, "2026-12-27": 3, "2026-12-28": 8, "2026-12-29": 4, "2026-12-30": 1},
};

export const LEETCODE_SNAPSHOT = {
  username: 'Anandpatekhede',
  profileUrl: 'https://leetcode.com/u/Anandpatekhede/',
  totalSolved: 137,
  easySolved: 41,
  mediumSolved: 73,
  hardSolved: 23,
  totalSubmissions: 167,
  ranking: 1330756,
  maxStreak: 39,
  activeDays: 82,
  endDate: '2026-12-30',
  // Non-zero submission dates from leetcode.com/u/Anandpatekhede/
  heatmapCounts: {"2026-02-15": 3, "2026-03-02": 4, "2026-08-31": 5, "2026-09-01": 1, "2026-09-02": 2, "2026-09-03": 1, "2026-09-04": 1, "2026-09-05": 1, "2026-09-06": 1, "2026-09-07": 1, "2026-09-08": 1, "2026-09-09": 2, "2026-09-10": 1, "2026-09-11": 1, "2026-09-12": 1, "2026-09-13": 2, "2026-09-14": 1, "2026-09-15": 1, "2026-09-16": 1, "2026-09-17": 2, "2026-09-18": 1, "2026-09-19": 2, "2026-09-21": 1, "2026-09-23": 1, "2026-09-26": 1, "2026-09-28": 1, "2026-09-30": 1, "2026-10-01": 2, "2026-10-02": 2, "2026-10-03": 2, "2026-10-04": 2, "2026-10-05": 1, "2026-10-06": 1, "2026-10-07": 3, "2026-10-08": 1, "2026-10-09": 1, "2026-10-10": 6, "2026-10-11": 1, "2026-10-12": 6, "2026-10-13": 1, "2026-10-14": 4, "2026-10-15": 3, "2026-10-16": 1, "2026-10-17": 1, "2026-10-18": 2, "2026-10-19": 7, "2026-10-20": 2, "2026-10-21": 1, "2026-10-22": 8, "2026-10-23": 2, "2026-10-24": 1, "2026-10-25": 2, "2026-10-26": 4, "2026-10-27": 1, "2026-10-28": 1, "2026-10-29": 1, "2026-10-30": 1, "2026-10-31": 1, "2026-11-01": 1, "2026-11-02": 1, "2026-11-03": 2, "2026-11-04": 4, "2026-11-05": 1, "2026-11-06": 1, "2026-11-07": 1, "2026-11-09": 1, "2026-11-10": 1, "2026-11-22": 1, "2026-11-23": 1, "2026-11-24": 2, "2026-11-25": 2, "2026-11-26": 1, "2026-11-27": 1, "2026-11-29": 1, "2026-12-21": 4, "2026-12-22": 6, "2026-12-23": 8, "2026-12-24": 5, "2026-12-25": 10, "2026-12-27": 6, "2026-12-28": 3, "2026-12-29": 3},
};

/** Generates a 52-week Sunday-aligned heatmap grid ending at endDate. */
export function buildHeatmapWeeks(
  counts: Record<string, number>,
  endDateStr: string,
  weeksCount = 40,
): HeatmapDay[][] {
  const end = new Date(`${endDateStr}T00:00:00Z`);
  // Align last column end to Saturday so rows cleanly represent Sun..Sat
  const dayOfWeek = end.getUTCDay();
  const totalDays = weeksCount * 7;
  const start = new Date(end);
  start.setUTCDate(end.getUTCDate() - (totalDays - 1) - (6 - dayOfWeek));

  const weeks: HeatmapDay[][] = [];
  for (let w = 0; w < weeksCount; w++) {
    const week: HeatmapDay[] = [];
    for (let d = 0; d < 7; d++) {
      const cur = new Date(start);
      cur.setUTCDate(start.getUTCDate() + w * 7 + d);
      const iso = cur.toISOString().slice(0, 10);
      week.push({ date: iso, count: cur <= end ? (counts[iso] ?? 0) : -1 });
    }
    weeks.push(week);
  }
  return weeks;
}
