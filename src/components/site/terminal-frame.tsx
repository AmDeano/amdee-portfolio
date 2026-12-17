import { cn } from "@/lib/utils";

/** Raised terminal window: prompt-style title bar, offset hard shadow, mono body. */
export function TerminalFrame({
  command,
  className,
  children,
  ...props
}: React.ComponentProps<"figure"> & { command: string }) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-lg border border-foreground/20 bg-card font-mono text-[0.8125rem] shadow-raised dark:border-border",
        className,
      )}
      {...props}
    >
      <figcaption className="flex items-center gap-2 border-b border-foreground/15 bg-secondary px-4 py-2.5 text-xs text-muted-foreground dark:border-border">
        <span className="text-signal-ink">amdee@casa:~$</span>
        <span className="truncate text-foreground">{command}</span>
      </figcaption>
      {children}
    </figure>
  );
}
