import { nowProject } from "@/data/profile";
import { ExternalLink, pillClass, Section } from "./ui";

export function Now() {
  return (
    <Section id="now" title="Now" sub="現在開発中">
      <article className="glass-panel grid items-center gap-7 p-3 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div
          aria-hidden
          className="grid aspect-video place-items-center rounded-[14px] bg-gradient-to-br from-[#253d67] to-[#121d30] text-center text-[clamp(1.25rem,3vw,2rem)] font-extrabold leading-tight text-white"
        >
          CCS
          <br />
          Economy
        </div>
        <div className="px-2 pb-2 md:p-3 md:pl-0">
          <span className="mb-2.5 inline-flex rounded-full bg-warning-soft px-3 py-0.5 text-xs font-bold text-warning">
            {nowProject.status}
          </span>
          <h3 className="mb-2 text-lg font-bold">{nowProject.title}</h3>
          <p className="mb-3">{nowProject.description}</p>
          <div className="flex flex-wrap gap-2">
            {nowProject.links.map((l) => (
              <ExternalLink key={l.href} href={l.href} className={pillClass.accent}>
                {l.label}
              </ExternalLink>
            ))}
          </div>
        </div>
      </article>
    </Section>
  );
}
