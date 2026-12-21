type LogoProps = {
  handle: string;
};

function Logo({ handle }: LogoProps) {
  return (
    <a
      href="#top"
      className="text-nav-logo text-text hover:text-accent justify-self-start font-mono transition-colors"
    >
      {handle}
    </a>
  );
}

export default Logo;
