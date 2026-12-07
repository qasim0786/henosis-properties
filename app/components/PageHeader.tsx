export function PageHeader({
  eyebrow,
  title,
  lede,
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
}) {
  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        {eyebrow ? (
          <p className="text-sm font-semibold uppercase tracking-wide text-pine">{eyebrow}</p>
        ) : null}
        <h1 className="mt-2 font-serif text-4xl text-navy">{title}</h1>
        {lede ? <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink/80">{lede}</p> : null}
      </div>
    </header>
  );
}
