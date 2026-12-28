import About from "@/features/about";
import { Contact, Footer } from "@/features/contact";
import Hero from "@/features/hero";
import Navigation from "@/features/navigation";
import MusicPlayer from "@/features/music-player";
import { BreakdownDialog } from "@/features/project-breakdown";
import SelectedWork from "@/features/selected-work";
import StackMarquee from "@/features/stack-marquee";

export default function Home() {
  return (
    <>
      <Navigation />
      <main id="main" tabIndex={-1}>
        <Hero />
        <StackMarquee />
        <SelectedWork />
        <About />
        <Contact />
      </main>
      <Footer />
      <BreakdownDialog />
      <MusicPlayer />
    </>
  );
}
