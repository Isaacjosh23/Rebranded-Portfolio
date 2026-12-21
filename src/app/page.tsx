// Temporary token check page. Replaced in the Static build milestone.
const swatches = [
  ["bg", "bg-bg"],
  ["surface", "bg-surface"],
  ["surface-inset", "bg-surface-inset"],
  ["band", "bg-band"],
  ["text", "bg-text"],
  ["muted", "bg-muted"],
  ["accent", "bg-accent"],
  ["on-accent", "bg-on-accent"],
  ["code", "bg-code"],
  ["line", "bg-line"],
  ["line-strong", "bg-line-strong"],
] as const;

export default function Home() {
  return (
    <main className="max-w-content px-gutter lg:px-gutter-lg mx-auto py-16">
      <p className="text-eyebrow text-accent font-mono uppercase">
        &gt;_ Frontend engineer
      </p>
      <h1 className="text-hero mt-6">I build for the browser.</h1>
      <p className="text-lead text-muted mt-6 max-w-xl">
        Design tokens from Figma &ldquo;02 / After Hours&rdquo;. Switch your OS
        theme or set data-theme on &lt;html&gt; to compare.
      </p>
      <p className="text-label text-muted mt-12 font-mono uppercase">
        01 / Tokens
      </p>
      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {swatches.map(([name, cls]) => (
          <li
            key={name}
            className="rounded-card border-line bg-surface border p-3"
          >
            <div className={`rounded-window border-line h-12 border ${cls}`} />
            <p className="text-label text-muted mt-2 font-mono">{name}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
