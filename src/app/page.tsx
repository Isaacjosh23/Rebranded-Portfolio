import Hero from "@/features/hero";
import Navigation from "@/features/navigation";
import StackMarquee from "@/features/stack-marquee";

// Sections are added one by one (see Build order in CLAUDE.md).
// The empty anchors below are temporary so the nav links have targets.
export default function Home() {
  return (
    <>
      <Navigation />
      <main id="main" tabIndex={-1}>
        <Hero />
        <StackMarquee />
        <section id="work" aria-label="Work" className="min-h-screen" />
        <section id="about" aria-label="About" className="min-h-screen" />
        <section id="contact" aria-label="Contact" className="min-h-screen" />
      </main>
    </>
  );
}
