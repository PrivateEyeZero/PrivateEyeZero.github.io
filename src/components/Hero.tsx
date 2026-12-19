import Image from "next/image";
import { profile } from "@/data/profile";
import { asset } from "@/lib/asset";
import { Contributions } from "./Contributions";

export function Hero() {
  return (
    <section className="grid items-center gap-8 rounded-[28px] border border-glass-line bg-[linear-gradient(90deg,#ffffffd9,#ffffffb3_64%,#eff3ffb3)] p-6 shadow-glass sm:grid-cols-[minmax(0,1fr)_auto] sm:p-12">
      <div className="order-2 sm:order-1">
        <div className="mb-3.5 flex flex-wrap gap-2">
          {profile.badges.map((b, i) => (
            <span
              key={b}
              className={
                i === 0
                  ? "inline-flex items-center rounded-full border border-glass-line bg-white/65 px-3 py-0.5 text-xs font-bold"
                  : "inline-flex items-center rounded-full border border-accent/15 bg-accent-soft px-3 py-0.5 text-xs font-bold text-accent"
              }
            >
              {b}
            </span>
          ))}
        </div>
        <h1 className="mb-3 text-[clamp(1.75rem,4vw,2.75rem)] font-extrabold leading-tight tracking-[-0.035em]">
          {profile.name}
        </h1>
        <p className="mb-6 max-w-2xl">{profile.summary}</p>
        <div className="flex flex-wrap gap-3">
          <a
            href="#works"
            className="inline-flex min-h-12 items-center rounded-xl bg-accent px-5 font-semibold text-white no-underline hover:bg-accent-hover"
          >
            作品を見る
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center rounded-xl border border-[#77859a] bg-white/55 px-5 font-semibold text-ink no-underline hover:bg-white"
          >
            GitHub
          </a>
        </div>
      </div>
      <Image
        src={asset(profile.avatar)}
        alt=""
        width={160}
        height={160}
        priority
        className="order-1 size-24 rounded-full border-4 border-white shadow-glass sm:order-2 sm:size-40"
      />
      <div className="order-3 min-w-0 sm:col-span-2">
        <Contributions user={profile.githubUser} />
      </div>
    </section>
  );
}
