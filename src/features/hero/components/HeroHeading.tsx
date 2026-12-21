type HeroHeadingProps = {
  label: string;
  phrase: string;
};

// Screen readers get one stable sentence. The visible headline is decorative
// and will later type through the phrases.
function HeroHeading({ label, phrase }: HeroHeadingProps) {
  return (
    <h1 className="w-full">
      <span className="sr-only">{label}</span>
      <span
        aria-hidden="true"
        className="text-hero text-text mx-auto block max-w-[8em] text-balance"
      >
        {phrase}
      </span>
    </h1>
  );
}

export default HeroHeading;
