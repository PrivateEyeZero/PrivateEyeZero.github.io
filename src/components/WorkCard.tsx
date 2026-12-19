import Image from "next/image";
import type { Lang, Work } from "@/data/works";
import { asset } from "@/lib/asset";
import { ExternalLink, pillClass, Tags } from "./ui";

// 画像が無い作品の仮サムネ配色
const langGradient: Record<Lang, string> = {
  Java: "from-[#fff4e6] to-[#fde2c4] text-[#9a3412]",
  TypeScript: "from-[#edf2ff] to-[#c9d6fb] text-accent",
  Python: "from-[#e8f5ef] to-[#c8e9d8] text-[#166446]",
  Rust: "from-[#f5ede6] to-[#e4d3c4] text-[#6b4f3a]",
};

export function WorkCard({ work }: { work: Work }) {
  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-card border border-glass-line bg-[linear-gradient(145deg,#ffffffe0,#ffffffa6)] shadow-glass transition hover:-translate-y-0.5 hover:border-accent">
      <div className="relative aspect-video overflow-hidden bg-tag">
        {work.thumb ? (
          <Image
            src={asset(work.thumb)}
            alt={`${work.title} のスクリーンショット`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
            className="object-cover"
          />
        ) : (
          <div
            className={`grid h-full place-items-center bg-gradient-to-br p-4 text-center text-xl font-extrabold break-all ${langGradient[work.lang]}`}
          >
            {work.title}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 px-4.5 pt-4 pb-4.5">
        <p className="text-xs font-bold text-muted">
          {work.lang} ・ {work.year}
        </p>
        <h3 className="text-[1.05rem] font-bold break-all">{work.title}</h3>
        <p className="text-sm text-ink-soft">{work.desc}</p>
        <Tags items={[work.lang, ...work.tags]} />
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {work.demo && (
            <ExternalLink href={work.demo} className={pillClass.accent}>
              Demo
            </ExternalLink>
          )}
          {work.repo && (
            <ExternalLink href={work.repo} className={pillClass.subtle}>
              GitHub
            </ExternalLink>
          )}
        </div>
      </div>
    </article>
  );
}
