// プロフィール・スキル・経歴・現在開発中のもの。
// TODO の箇所は実際の内容に合わせて書き換えてください。

export type Skill = { name: string; years: number };
export type Career = {
  period: string;
  title: string;
  description: string;
  tags: string[];
};
export type NowProject = {
  title: string;
  description: string;
  status: string;
  links: { label: string; href: string }[];
};

export const profile = {
  // TODO: 本名を載せる場合はここを書き換え
  name: "PrivateEye_Zero",
  avatar: "/avatar.png",
  github: "https://github.com/PrivateEyeZero",
  githubUser: "PrivateEyeZero",
  badges: ["学生エンジニア", "長期インターン 約2年半"],
  summary:
    "Java と TypeScript を中心に、Minecraft サーバー向けプラグインから Web アプリケーションまで開発しています。IT企業での約2年半の長期インターンで、チームでのプロダクト開発を経験しました。",
  // TODO: 大学・学年・志望職種などを追記
  about:
    "「実際に誰かに使ってもらえるもの」を作るのが好きです。Minecraft サーバーの運営をきっかけにプログラミングを始め、プラグイン開発を通じて Java を習得しました。現在は Web 技術（TypeScript / Next.js など）を中心に開発しています。",
};

// バーの長さは最長の年数を 100% として計算
export const skills: Skill[] = [
  { name: "Java", years: 3 },
  { name: "TypeScript", years: 3 },
  { name: "Python", years: 1 },
];

export const technologies = [
  "Spigot / Paper API",
  "Next.js",
  "React",
  "Tailwind CSS",
  "Express",
  "MySQL",
  "Discord.js",
  "Git / GitHub",
];

export const careers: Career[] = [
  {
    period: "約2年半 ・ 長期インターン",
    title: "AI・DX系スタートアップ ― ソフトウェアエンジニア（インターン）",
    // TODO: 担当したプロダクト・役割・技術を具体的に（NDA の範囲で）
    description:
      "長期インターンを通じて、主に Web アプリケーション開発に携わりました。社員エンジニアと同じチームでの開発を通じて、要件定義からテストまでの一連の流れ、およびコードレビューやドキュメント作成を始めとするチーム開発の基礎を学びました。",
    tags: ["TypeScript", "チーム開発", "コードレビュー"],
  },
];

export const nowProject: NowProject = {
  title: "千葉大学CCS 経済システム",
  status: "開発中",
  // TODO: 機能・技術スタック・自分の担当範囲を追記
  description:
    "千葉大学電子計算機研究会（CCS）で利用する経済システムを開発しています。サークル内で長期的に運用することを前提に、設計から実装までを担当しています。",
  links: [{ label: "CCS 公式サイト", href: "https://densanken.com/" }],
};
