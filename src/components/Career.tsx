import { careers } from "@/data/profile";
import { Section, Tags } from "./ui";

export function Career() {
  return (
    <Section id="career" title="Career">
      <ol className="grid gap-4">
        {careers.map((c) => (
          <li key={c.title} className="glass-panel border-l-4 border-l-accent p-6">
            <p className="mb-1 text-[0.8125rem] font-bold text-accent">{c.period}</p>
            <h3 className="mb-2 text-lg font-bold">{c.title}</h3>
            <p className="mb-3">{c.description}</p>
            <Tags items={c.tags} />
          </li>
        ))}
      </ol>
    </Section>
  );
}
