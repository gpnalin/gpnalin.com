export function SectionHeading({
  children,
  id,
}: {
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <div id={id} className="mb-12 scroll-mt-24">
      <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
        <span className="font-mono text-accent-cyan">// </span>
        {children}
      </h2>
      <div className="mt-2 h-px w-16 bg-accent-cyan" />
    </div>
  );
}
