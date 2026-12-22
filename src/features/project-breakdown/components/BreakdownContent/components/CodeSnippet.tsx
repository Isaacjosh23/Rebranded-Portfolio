import TerminalWindow from "@/ui/TerminalWindow";

type CodeSnippetProps = {
  title: string;
  tag: string;
  code: string;
};

// Code shown in a small terminal window. Scrolls sideways on narrow screens.
function CodeSnippet({ title, tag, code }: CodeSnippetProps) {
  return (
    <TerminalWindow
      title={title}
      tag={tag}
      variant="inset"
      className="rounded-window"
    >
      <pre className="text-card-preview text-code overflow-x-auto px-4 py-3.5">
        <code>{code}</code>
      </pre>
    </TerminalWindow>
  );
}

export default CodeSnippet;
