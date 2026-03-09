export function Terminal({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full overflow-hidden rounded-lg border border-border bg-background-surface shadow-2xl">
      {/* Title bar */}
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <div className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <div className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <div className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-2 font-mono text-xs text-foreground-subtle">
          nalin@dev ~ %
        </span>
      </div>
      {/* Terminal content */}
      <div className="p-5 font-mono text-sm leading-relaxed sm:p-6 sm:text-base">
        {children}
      </div>
    </div>
  );
}
