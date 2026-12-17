import { cn } from "@/lib/utils";

/** Section opener: a prompt-style command (what this block "runs") above the title. */
export function SectionHeader({
  id,
  command,
  title,
  lede,
  className,
}: {
  id: string;
  command: string;
  title: string;
  lede?: string;
  className?: string;
}) {
  return (
    <header className={cn("max-w-3xl", className)}>
      <p className="font-mono text-xs text-muted-foreground" aria-hidden>
        <span className="text-signal-ink">$</span> {command}
      </p>
      <h2 id={id} className="mt-3 text-display font-extrabold tracking-[-0.015em]">
        {title}
      </h2>
      {lede && <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">{lede}</p>}
    </header>
  );
}

/** Section wrapper: consistent rhythm, anchor target, and scroll offset under the sticky header. */
export function Section({
  id,
  labelledBy,
  className,
  children,
}: {
  id: string;
  labelledBy: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("scroll-mt-20 border-b", className)}>
      <div className="mx-auto max-w-site px-5 py-20 sm:py-28">{children}</div>
    </section>
  );
}
