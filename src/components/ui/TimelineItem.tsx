import type { ExperienceEntry } from "@/data/experience";

export function TimelineItem({ entry }: { entry: ExperienceEntry }) {
  const isCurrent = entry.endDate === "Present";

  return (
    <div className="relative pl-8 pb-10 last:pb-0">
      {/* Vertical line */}
      <div className="absolute top-2 left-[7px] bottom-0 w-px bg-border last:hidden" />

      {/* Dot */}
      <div
        className={`absolute left-0 top-2 h-[15px] w-[15px] rounded-full border-2 ${
          isCurrent
            ? "animate-pulse-green border-accent-green bg-accent-green/20"
            : "border-accent-cyan bg-background"
        }`}
      />

      <div>
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3">
          <h3 className="text-lg font-semibold text-foreground">
            {entry.role}
          </h3>
          <span className="font-mono text-sm text-accent-cyan">
            @ {entry.company}
          </span>
        </div>
        <div className="mt-1 flex flex-wrap gap-3 font-mono text-xs text-foreground-subtle">
          <span>
            {entry.startDate} — {entry.endDate}
          </span>
          <span>{entry.location}</span>
        </div>
        <ul className="mt-3 space-y-1.5">
          {entry.description.map((item, i) => (
            <li
              key={i}
              className="flex items-start gap-2 text-sm text-foreground-muted"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cyan/50" />
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-3 flex flex-wrap gap-2">
          {entry.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded border border-border bg-background-elevated px-2 py-0.5 font-mono text-[10px] text-foreground-subtle"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
