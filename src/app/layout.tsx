import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";

const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-noto-sans-jp",
  preload: false,
});

export const metadata: Metadata = {
  title: `${profile.name} | Portfolio`,
  description: "Java / TypeScript を中心に開発している学生エンジニアのポートフォリオです。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" className={`${notoSansJp.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans text-ink leading-[1.7]">{children}</body>
    </html>
  );
}
