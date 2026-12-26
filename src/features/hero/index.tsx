import { heroTags, heroTagsSmall } from "@/content/floatingTags";
import { site } from "@/content/site";
import FloatingTags from "@/ui/FloatingTags";
import HeroActions from "./components/HeroActions";
import HeroHeading from "./components/HeroHeading";
import HeroTerminal from "./components/HeroTerminal";

// Centred introduction: eyebrow, headline, intro and actions, then the
// terminal window.
function Hero() {
  const { hero } = site;

  return (
    <section
      id="intro"
      aria-label="Introduction"
      className="px-gutter lg:px-gutter-lg relative isolate pt-8 pb-7.5 md:px-10 lg:pt-11.75 lg:pb-13.5"
    >
      {/* Only on wide screens, where the sides of the hero are empty. */}
      <FloatingTags
        tags={heroTags}
        className="hidden overflow-hidden xl:block"
      />
      {/* Smaller screens: vertical tags in the side gutters. */}
      <FloatingTags
        tags={heroTagsSmall}
        className="overflow-hidden lg:hidden"
      />
      <div className="max-w-content mx-auto flex flex-col items-center gap-5.5 text-center lg:gap-7.5">
        <div className="flex w-full flex-col items-center gap-3.25 lg:gap-4.5">
          <p className="text-eyebrow text-accent font-mono whitespace-pre">
            {hero.eyebrow}
          </p>
          <HeroHeading
            label={hero.headingLabel}
            phrases={hero.phrases}
            staticPhrase={hero.staticPhrase}
          />
          <p className="text-lead text-muted max-w-125">{hero.intro}</p>
          <HeroActions actions={hero.actions} />
        </div>
        <HeroTerminal terminal={hero.terminal} />
      </div>
    </section>
  );
}

export default Hero;
