import type { ReactNode } from "react";

export function Section({
  id,
  title,
  sub,
  children,
}: {
  id: string;
  title: string;
  sub?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mt-16">
      <h2 className="mb-5 text-2xl font-extrabold tracking-tight">
        {title}
        {sub && <span className="ml-2 text-sm font-semibold text-muted">{sub}</span>}
      </h2>
      {children}
    </section>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-md bg-tag px-2.5 py-0.5 text-xs font-semibold text-ink-soft">{children}</span>
  );
}

export function Tags({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <Tag key={t}>{t}</Tag>
      ))}
    </div>
  );
}

const pillBase =
  "inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[0.8125rem] font-semibold no-underline transition-colors";

export const pillClass = {
  accent: `${pillBase} border-accent/15 bg-accent-soft text-accent shadow-pill hover:bg-accent-softer hover:text-accent-hover`,
  subtle: `${pillBase} border-glass-line bg-white/70 text-muted shadow-[inset_0_1px_#ffffffc7] hover:bg-white hover:text-ink`,
  active: `${pillBase} border-accent bg-accent text-white`,
};

export function ExternalLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}
