import { cn } from "@/lib/utils";

/** Tech tag: mono, hairline, no fill. Tags are data, so they stay quiet. */
export function Badge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border border-foreground/15 px-1.5 py-0.5 font-mono text-[0.6875rem] leading-none text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}
