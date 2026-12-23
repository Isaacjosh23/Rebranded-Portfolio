import type { ReactNode } from "react";

type CommandLineProps = {
  prompt: string;
  command?: string;
  children?: ReactNode;
};

function CommandLine({ prompt, command, children }: CommandLineProps) {
  return (
    <p className="text-text">
      <span className="text-accent">{prompt} </span>
      {command}
      {children}
    </p>
  );
}

export default CommandLine;
