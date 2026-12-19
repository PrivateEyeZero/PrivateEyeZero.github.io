// GitHub の草（コントリビューション）とストリークを表示する。
// データは github-contributions-api.jogruber.de（GitHub の公開プロフィールを JSON 化する非公式 API）から取得。
// 静的書き出し（GitHub Pages）なので、取得はビルド時の 1 回だけ。毎日の再ビルドで更新する（.github/workflows/deploy.yml）。
type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
type ApiResponse = { total: Record<string, number>; contributions: Day[] };
type Streak = { days: number; start: string; end: string };
type Stats = {
  total: number;
  since: string;
  current: Streak;
  longest: Streak;
  lastYear: Day[];
  lastYearTotal: number;
};

// GitHub と同じ緑の 5 段階
const levelClass = ["bg-[#ebedf0]", "bg-[#9be9a8]", "bg-[#40c463]", "bg-[#30a14e]", "bg-[#216e39]"];

async function getStats(user: string): Promise<Stats | null> {
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=all`);
    if (!res.ok) throw new Error(`GitHub contributions API: ${res.status}`);
    return toStats((await res.json()) as ApiResponse);
  } catch (e) {
    // CI ではビルドを失敗させ、公開中のページ（前回の草）をそのまま残す。
    // ローカルでは草の欄を出さずにビルドを続ける。
    if (process.env.CI) throw e;
    console.warn(e);
    return null;
  }
}

function toStats(data: ApiResponse): Stats {
  // 日本時間の「今日」までに絞り、日付順に並べる（API は年の降順で、年末までの未来日も含む）
  const today = new Date(Date.now() + 9 * 3600_000).toISOString().slice(0, 10);
  const days = data.contributions.filter((d) => d.date <= today).sort((a, b) => a.date.localeCompare(b.date));

  // 最長ストリーク
  let longest: Streak = { days: 0, start: "", end: "" };
  let run = 0;
  days.forEach((d, i) => {
    run = d.count > 0 ? run + 1 : 0;
    if (run > longest.days) longest = { days: run, start: days[i - run + 1].date, end: d.date };
  });

  // 現在のストリーク（今日がまだ 0 件でも、昨日まで続いていれば継続中とみなす）
  let i = days.length - 1;
  if (days[i]?.count === 0) i--;
  const end = days[i]?.date ?? "";
  let n = 0;
  while (i >= 0 && days[i].count > 0) {
    n++;
    i--;
  }
  const current: Streak = n > 0 ? { days: n, start: days[i + 1].date, end } : { days: 0, start: "", end: "" };

  // 草は日曜始まりで 53 週分
  const weekday = new Date(today).getUTCDay();
  const lastYear = days.slice(-(52 * 7 + weekday + 1));

  return {
    total: Object.values(data.total).reduce((a, b) => a + b, 0),
    since: days.find((d) => d.count > 0)?.date ?? days[0].date,
    current,
    longest,
    lastYear,
    lastYearTotal: lastYear.reduce((a, d) => a + d.count, 0),
  };
}

// "2024-04-26" → "2024.4.26"
function fmt(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  return `${y}.${m}.${d}`;
}

// 同じ年なら終わりの年を省く: "2024.4.26 – 12.18"
function fmtRange({ start, end }: Streak) {
  if (!start) return "—";
  const e = start.slice(0, 4) === end.slice(0, 4) ? fmt(end).replace(/^\d+\./, "") : fmt(end);
  return start === end ? fmt(start) : `${fmt(start)} – ${e}`;
}

export async function Contributions({ user }: { user: string }) {
  const stats = await getStats(user);
  if (!stats) return null;

  return (
    <div className="grid gap-4 xl:grid-cols-[auto_minmax(0,1fr)]">
      <StreakStats stats={stats} />
      <Graph days={stats.lastYear} total={stats.lastYearTotal} />
    </div>
  );
}

function StreakStats({ stats }: { stats: Stats }) {
  const item = "flex flex-col items-center justify-center px-2 text-center sm:px-4";
  const num = "text-2xl font-extrabold tracking-tight tabular-nums sm:text-[1.75rem]";
  const label = "mt-1.5 text-xs font-bold sm:text-sm";
  const sub = "mt-1 text-[0.6875rem] text-muted sm:text-xs";

  return (
    <div className="glass-panel grid grid-cols-3 divide-x divide-line py-5">
      <div className={item}>
        <span className={num}>{stats.total.toLocaleString()}</span>
        <span className={label}>Total Contributions</span>
        <span className={sub}>{fmt(stats.since)} – Present</span>
      </div>
      <div className={item}>
        <span className="relative grid size-[4.5rem] place-items-center rounded-full border-4 border-accent sm:size-20">
          <FlameIcon className="absolute -top-3 left-1/2 size-5 -translate-x-1/2 bg-white px-0.5 text-accent" />
          <span className={num}>{stats.current.days}</span>
        </span>
        <span className={`${label} text-accent`}>Current Streak</span>
        <span className={sub}>{fmtRange(stats.current)}</span>
      </div>
      <div className={item}>
        <span className={num}>{stats.longest.days}</span>
        <span className={label}>Longest Streak</span>
        <span className={sub}>{fmtRange(stats.longest)}</span>
      </div>
    </div>
  );
}

function Graph({ days, total }: { days: Day[]; total: number }) {
  const weeks = Math.ceil(days.length / 7);

  // 月が変わった週の列に月ラベルを置く（先頭の半端な月は、次の月と近すぎれば省く）
  const months: { col: number; label: string }[] = [];
  for (let w = 0; w < weeks; w++) {
    const label = `${Number(days[w * 7].date.slice(5, 7))}月`;
    if (months.at(-1)?.label !== label) months.push({ col: w, label });
  }
  if (months.length > 1 && months[1].col - months[0].col < 3) months.shift();

  return (
    <div className="glass-panel min-w-0 p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2 text-sm">
        <span className="font-bold">GitHub Contributions</span>
        <span className="text-muted">
          過去1年で <strong className="text-ink">{total.toLocaleString()}</strong> contributions
        </span>
      </div>
      {/* 枠の幅に合わせてマスが伸縮する（横スクロールなし）。大きくなりすぎないよう最大幅を設ける */}
      <div className="max-w-[820px]">
        <div aria-hidden className="relative mb-1 h-4 text-[0.6875rem] text-muted">
          {months.map((m, i) => (
            <span
              key={m.col}
              // 狭い画面ではラベルが重なるので 1 つおきに表示
              className={`absolute whitespace-nowrap ${i % 2 ? "hidden sm:inline" : ""}`}
              // 右端に近いラベルははみ出さないよう右端に揃える
              style={weeks - m.col < 3 ? { right: 0 } : { left: `${(m.col / weeks) * 100}%` }}
            >
              {m.label}
            </span>
          ))}
        </div>
        <div
          role="img"
          aria-label={`過去1年の GitHub コントリビューション数: ${total}`}
          className="grid grid-flow-col grid-rows-7 gap-[2px] sm:gap-[3px]"
          style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` }}
        >
          {days.map((d) => (
            <span
              key={d.date}
              title={`${d.date}: ${d.count} contributions`}
              className={`aspect-square rounded-[2px] ${levelClass[d.level]}`}
            />
          ))}
        </div>
      </div>
      <div aria-hidden className="mt-2 flex items-center justify-end gap-1 text-[0.6875rem] text-muted">
        Less
        {levelClass.map((c) => (
          <span key={c} className={`size-2.5 rounded-[2px] ${c}`} />
        ))}
        More
      </div>
    </div>
  );
}

function FlameIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 2c.5 3.5-1.6 5.4-3.2 7.2C7.3 10.9 6 12.6 6 15a6 6 0 0 0 12 0c0-2.2-.9-4.3-2.4-6-.2 1.6-1 2.9-2.3 3.6.6-3.6-.6-7.6-1.3-10.6Z" />
    </svg>
  );
}
