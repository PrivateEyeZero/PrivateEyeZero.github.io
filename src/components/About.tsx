import { profile, skills, technologies } from "@/data/profile";
import { Section, Tags } from "./ui";

export function About() {
  const maxYears = Math.max(...skills.map((s) => s.years));

  return (
    <Section id="about" title="About">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="glass-panel p-6">
          <h3 className="mb-2 text-lg font-bold">自己紹介</h3>
          <p>{profile.about}</p>
        </div>
        <div className="glass-panel p-6">
          <h3 className="mb-3 text-lg font-bold">スキル</h3>
          <ul className="grid gap-2.5">
            {skills.map((s) => (
              <li key={s.name} className="grid grid-cols-[7rem_1fr_3rem] items-center gap-3">
                <span className="font-bold">{s.name}</span>
                <span className="h-2 overflow-hidden rounded-full bg-tag">
                  <span
                    className="block h-full rounded-full bg-gradient-to-r from-[#9aafe9] to-accent"
                    style={{ width: `${(s.years / maxYears) * 100}%` }}
                  />
                </span>
                <span className="text-right text-sm font-semibold text-muted">{s.years}年</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 mb-2 text-[0.8125rem] font-bold text-muted">使用経験のある技術</p>
          <Tags items={technologies} />
        </div>
      </div>
    </Section>
  );
}
