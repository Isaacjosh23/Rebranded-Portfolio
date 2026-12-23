import { site } from "@/content/site";
import { stack } from "@/content/stack";
import TerminalWindow from "@/ui/TerminalWindow";
import CommandLine from "./components/CommandLine";
import StackLines from "./components/StackLines";

type Terminal = typeof site.hero.terminal;

type HeroTerminalProps = {
  terminal: Terminal;
};

// Shell session: whoami, then cat stack.txt typing through the stack, and an
// empty prompt line at the bottom.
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
        <StackLines lines={stack.terminalLines} cursor={cursor} />
        <CommandLine prompt={prompt} />
      </div>
    </TerminalWindow>
  );
}

export default HeroTerminal;
