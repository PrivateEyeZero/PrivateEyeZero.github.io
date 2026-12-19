"use client";

import { useState } from "react";
import type { Lang, Work } from "@/data/works";
import { pillClass } from "./ui";
import { WorkCard } from "./WorkCard";

type Filter = "All" | Lang;

export function WorkList({ works }: { works: Work[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const filters: Filter[] = ["All", ...new Set(works.map((w) => w.lang))];
  const visible = filter === "All" ? works : works.filter((w) => w.lang === filter);

  return (
    <>
      <div role="group" aria-label="言語で絞り込み" className="mb-5 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={filter === f ? pillClass.active : pillClass.subtle}
          >
            {f}
            <span className="opacity-70">
              {f === "All" ? works.length : works.filter((w) => w.lang === f).length}
            </span>
          </button>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((w) => (
          <WorkCard key={w.title} work={w} />
        ))}
      </div>
    </>
  );
}
