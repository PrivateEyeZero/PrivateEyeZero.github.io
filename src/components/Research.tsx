import { researches } from "@/data/profile";
import { ExternalLink, pillClass, Section, Tags } from "./ui";

export function Research() {
  return (
    <Section id="research" title="Research" sub="卒業研究">
      <div className="grid gap-4 md:grid-cols-2">
        {researches.map((r) => (
          <article key={r.school} className="glass-panel flex flex-col p-6">
            <p className="mb-1 text-[0.8125rem] font-bold text-accent">{r.school}</p>
            <h3 className="mb-2 text-lg font-bold">{r.title}</h3>
            <p className="mb-3">{r.description}</p>
            <Tags items={r.tags} />
            {r.repo && (
              <div className="mt-auto pt-4">
                <ExternalLink href={r.repo} className={pillClass.subtle}>
                  GitHub
                </ExternalLink>
              </div>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
