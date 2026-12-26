type AboutSlideProps = {
  title: string;
  statement: string;
  meta: string;
  label: string;
};

// One panel of the About carousel: a small title, the statement, then a mono
// line of keywords.
function AboutSlide({ title, statement, meta, label }: AboutSlideProps) {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={label}
      className="flex w-full shrink-0 snap-start flex-col gap-3.75"
    >
      <h3 className="text-mono-sm text-muted font-mono uppercase">{title}</h3>
      <p className="text-statement text-text">{statement}</p>
      <p className="text-mono-sm text-muted mt-auto font-mono">{meta}</p>
    </div>
  );
}

export default AboutSlide;
