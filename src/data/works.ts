// 作品データ。ここを編集するだけで一覧が更新されます。
// 「サムネ・説明文・リンク」の3点セットで書く。
//   desc  : 何を・何のために・何を工夫したか を1〜2行で（「頑張りました」ではなく具体的に）
//   lang  : 絞り込みに使うメイン言語
//   thumb : public/ 以下の画像パス（例: "/works/supercraft.webp"、16:9・100〜200KB 目安）。省略時は仮サムネ
// ※ 説明文はリポジトリ名・設定ファイルから推測したものを含みます。実際の内容に合わせて修正してください。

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
    title: "GraduationResearch",
    desc: "卒業研究で開発した Web アプリケーション。Next.js + Chakra UI のフロントエンドと、Express + MySQL のバックエンドで構成し、Discord と連携。",
    lang: "TypeScript",
    tags: ["Next.js", "Express", "MySQL", "Discord.js"],
    year: 2024,
    repo: gh("GraduationResearch"),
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
