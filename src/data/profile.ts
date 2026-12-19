export type Skill = { name: string; years: number };
export type Career = {
  period: string;
  title: string;
  description: string;
  tags: string[];
};
export type Research = {
  school: string;
  title: string;
  description: string;
  tags: string[];
  repo?: string;
};
export type NowProject = {
  title: string;
  description: string;
  status: string;
  links: { label: string; href: string }[];
};

export const profile = {
  name: "PrivateEye_Zero",
  avatar: "/avatar.png",
  github: "https://github.com/PrivateEyeZero",
  githubUser: "PrivateEyeZero",
  badges: ["学生エンジニア", "長期インターン (2024/08 ~ 現在)"],
  summary:
    "Java と TypeScript を中心に、Minecraft サーバー向けプラグインから Web アプリケーションまで開発しています。IT企業での約2年半の長期インターンで、チームでのプロダクト開発を経験しました。",
  about:
    "「実際に誰かに使ってもらえるもの」を作るのが好きです。Minecraft サーバーの運営をきっかけにプログラミングを始め、プラグイン開発を通じて Java を習得しました。現在は Web 技術（TypeScript / Next.js など）を中心に開発しています。",
};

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
    period: "長期インターン (2024/08 ~ 現在)",
    title: "AI・DX系スタートアップ ― ソフトウェアエンジニア（インターン）",
    description:
      "長期インターンを通じて、主に Web アプリケーション開発に携わりました。社員エンジニアと同じチームでの開発を通じて、要件定義からテストまでの一連の流れ、およびコードレビューやドキュメント作成を始めとするチーム開発の基礎を学び、実務経験を通したさらなる成長を目指しています。",
    tags: ["TypeScript", "チーム開発", "コードレビュー"],
  },
];

export const researches: Research[] = [
  {
    school: "大学",
    title: "小論文の自動採点",
    description:
      "記述式試験における小論文の自動採点システムの研究。BERT を用いた自然言語処理モデルを構築し、アクティブラーニングなどを取り入れ、限られたデータにおける効率的な採点精度向上を目指した。",
    tags: ["Python", "PyTorch", "機械学習"],
  },
  {
    school: "高専",
    title: "複数SNS連携による緊急連絡システム",
    description:
      "DiscordやLINE のアカウントを連携し、サービス障害などが起きた場合でも、より確実に緊急連絡メッセージを送信できる Web アプリを開発。",
    tags: ["Next.js", "Express", "MySQL", "Discord.js", "LINE API"],
    repo: "https://github.com/PrivateEyeZero/GraduationResearch",
  },
];

export const nowProject: NowProject = {
  title: "千葉大学CCS 経済システム",
  status: "開発中",
  description:
    "千葉大学電子計算機研究会（CCS）で利用する経済システムを開発しています。サークル内で長期的に運用することを前提に、設計から実装までを担当しています。",
  links: [{ label: "CCS 公式サイト", href: "https://densanken.com/" }],
};
