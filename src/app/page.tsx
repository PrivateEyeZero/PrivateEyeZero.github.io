import { About } from "@/components/About";
import { Career } from "@/components/Career";
import { Research } from "@/components/Research";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Now } from "@/components/Now";
import { Section } from "@/components/ui";
import { WorkList } from "@/components/WorkList";
import { profile } from "@/data/profile";
import { works } from "@/data/works";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top" className="mx-auto mt-8 w-[min(calc(100%-2rem),1176px)] sm:w-[min(calc(100%-4rem),1176px)]">
        <Hero />
        <About />
        <Career />
        <Research />
        <Now />
        <Section id="works" title="Works">
          <p className="-mt-2 mb-5 text-sm text-muted">
            ※ 掲載しているのは、公開可能な制作物の一部です。
          </p>
          <WorkList works={works} />
        </Section>
      </main>
      <footer className="mt-20 border-t border-line px-4 py-8 text-center text-sm text-muted">
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-accent">
          GitHub
        </a>
        <p className="mt-2">&copy; 2026 {profile.name}</p>
      </footer>
    </>
  );
}
