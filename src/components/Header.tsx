import { profile } from "@/data/profile";

const navItems = [
  { href: "#about", label: "About" },
  { href: "#career", label: "Career" },
  { href: "#research", label: "Research" },
  { href: "#now", label: "Now" },
  { href: "#works", label: "Works" },
];

export function Header() {
  return (
    <header className="sticky top-2.5 z-50 mx-auto mt-3 w-[min(calc(100%-2rem),1176px)] rounded-card border border-glass-line bg-white/70 shadow-glass backdrop-blur-md backdrop-saturate-150 sm:w-[min(calc(100%-4rem),1176px)]">
      <div className="flex min-h-[62px] items-center gap-3 px-2 py-1.5 sm:px-5">
        <a href="#top" className="mr-auto hidden font-extrabold tracking-tight text-ink no-underline sm:block">
          {profile.name}
        </a>
        <nav aria-label="メインメニュー" className="flex flex-1 justify-center gap-0 sm:flex-none sm:gap-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center rounded-md px-2 text-[0.8125rem] font-semibold text-[#233146] no-underline decoration-2 underline-offset-[0.42em] hover:text-ink hover:underline sm:px-3 sm:text-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
