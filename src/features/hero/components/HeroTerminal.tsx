import { site } from "@/content/site";
import { stack } from "@/content/stack";
import TerminalWindow from "@/ui/TerminalWindow";

type Terminal = typeof site.hero.terminal;

type HeroTerminalProps = {
  terminal: Terminal;
};

type CommandLineProps = {
  prompt: string;
  command?: string;
  cursor?: string;
};

function CommandLine({ prompt, command, cursor }: CommandLineProps) {
  return (
    <p className="text-text">
      <span className="text-accent">{prompt} </span>
      {command}
      {cursor && <span className="text-accent">{cursor}</span>}
    </p>
  );
}

// Static shell session. The stack line will later type through every entry.
function HeroTerminal({ terminal }: HeroTerminalProps) {
  const { prompt, whoami, stackCommand, cursor } = terminal;

  return (
    <TerminalWindow
      title={terminal.title}
      tag={terminal.tag}
      className="w-full lg:max-w-156"
    >
      <div className="text-terminal flex flex-col gap-0.75 p-3.25 whitespace-nowrap lg:gap-1.25 lg:px-4.75 lg:py-4.25">
        <CommandLine prompt={prompt} command={whoami.command} />
        <p className="text-code">{whoami.output}</p>
        <CommandLine prompt={prompt} command={stackCommand} />
        <p className="text-text">{stack.terminalLines[0]}</p>
        <CommandLine prompt={prompt} cursor={cursor} />
      </div>
    </TerminalWindow>
  );
}

export default HeroTerminal;
