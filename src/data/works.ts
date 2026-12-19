export type Lang = "Java" | "TypeScript" | "Python" | "Rust";

export type Work = {
  title: string;
  desc: string;
  lang: Lang;
  tags: string[];
  year: number;
  repo?: string;
  demo?: string;
  thumb?: string;
};

const gh = (name: string) => `https://github.com/PrivateEyeZero/${name}`;

export const works: Work[] = [
  {
    title: "Portfolio（このサイト）",
    desc: "作品と経歴をまとめたポートフォリオサイト。GitHub Actions を用いて、GitHub のコミット状況などを自動更新している。",
    lang: "TypeScript",
    tags: ["Next.js", "Tailwind CSS", "GitHub Actions", "GitHub Pages"],
    year: 2026,
    repo: gh("PrivateEyeZero.github.io"),
    demo: "https://privateeyezero.github.io/",
  },
  {
    title: "InventoryShare",
    desc: "Minecraft サーバー向けプラグイン。サーバ間でプレイヤーのインベントリを共有する仕組みを提供。",
    lang: "Java",
    tags: ["Spigot API"],
    year: 2023,
    repo: gh("InventoryShare"),
  },
  {
    title: "SuperCraft",
    desc: "Minecraft サーバー向けのカスタムクラフト拡張プラグイン。",
    lang: "Java",
    tags: ["Spigot API"],
    year: 2023,
    repo: gh("SuperCraft"),
  },
  {
    title: "CasinoPlugin",
    desc: "スロットやコインゲームを遊べるカジノ機能を追加する Minecraft プラグイン。サーバー内経済と連動。",
    lang: "Java",
    tags: ["Spigot API"],
    year: 2023,
    repo: gh("CasinoPlugin"),
  },
  {
    title: "SeeleServerAssist",
    desc: "特定サーバーの運営を支援するための専用プラグイン。職業（ジョブ）システムなどを実装。",
    lang: "Java",
    tags: ["Spigot API"],
    year: 2023,
    repo: gh("SeeleServerAssist"),
  },
  {
    title: "TDhelper",
    desc: "Minecraft サーバー上のゲームモード運営を補助するプラグイン。",
    lang: "Java",
    tags: ["Spigot API"],
    year: 2023,
    repo: gh("TDhelper"),
  },
  {
    title: "GachaPlugin",
    desc: "サーバー内で設定可能なガチャを提供する Minecraft プラグイン。",
    lang: "Java",
    tags: ["Spigot API"],
    year: 2023,
    repo: gh("GachaPlugin"),
  },
  {
    title: "TradeShop",
    desc: "プレイヤー間のアイテム取引・ショップ機能を提供する Minecraft プラグイン。",
    lang: "Java",
    tags: ["Spigot API"],
    year: 2023,
    repo: gh("TradeShop"),
  },
  {
    title: "ChangeToBarrel",
    desc: "指定ワールドで設置されたチェストを自動で樽に置き換え、サーバー負荷を軽減するプラグイン。",
    lang: "Java",
    tags: ["Spigot API"],
    year: 2022,
    repo: gh("ChangeToBarrel"),
  },
];
