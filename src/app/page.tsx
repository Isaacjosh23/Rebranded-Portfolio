import Hero from "@/features/hero";
import Navigation from "@/features/navigation";
import { BreakdownDialog } from "@/features/project-breakdown";
import SelectedWork from "@/features/selected-work";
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
        <SelectedWork />
        <section id="about" aria-label="About" className="min-h-screen" />
        <section id="contact" aria-label="Contact" className="min-h-screen" />
      </main>
      <BreakdownDialog />
    </>
  );
}
