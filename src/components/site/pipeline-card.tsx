"use client";

import { CheckIcon, RotateCcwIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { TerminalFrame } from "./terminal-frame";

// Demo run: stage order is the brief's; durations are illustrative, and the card says so.
const STAGES = [
  { id: "lint", ms: 650, took: "14s" },
  { id: "test", ms: 1000, took: "48s" },
  { id: "sonar", name: "sonarqube", ms: 850, took: "31s" },
  { id: "trivy", ms: 800, took: "22s" },
  { id: "build", ms: 1100, took: "1m 06s" },
  { id: "deploy", ms: 900, took: "19s" },
] as const;
const SPINNER = ["|", "/", "-", "\\"];

export function PipelineCard({ className }: { className?: string }) {
  const t = useTranslations("home.pipeline");
  const [started, setStarted] = useState(false);
  const [passed, setPassed] = useState(0);
  const [frame, setFrame] = useState(0);
  const done = passed === STAGES.length;
  const running = started && !done;

  // Reduced motion: jump straight to the finished run.
  const start = () => {
    setStarted(true);
    setPassed(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? STAGES.length : 0);
  };

  useEffect(() => {
    const id = setTimeout(start, 500);
    return () => clearTimeout(id);
  }, []);

  // Advance one stage at a time; each stage owns its own run time.
  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => setPassed((p) => p + 1), STAGES[passed].ms);
    return () => clearTimeout(id);
  }, [running, passed]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setFrame((f) => (f + 1) % SPINNER.length), 110);
    return () => clearInterval(id);
  }, [running]);

  return (
    <TerminalFrame command="gh run watch --branch main" aria-label={t("label")} className={className}>
      <div className="flex items-baseline justify-between gap-4 px-4 pt-4 pb-3 text-xs text-muted-foreground">
        <span>{t("title")}</span>
        <span className="tabular-nums">
          {passed}/{STAGES.length}
        </span>
      </div>

      <ol className="px-2">
        {STAGES.map((stage, i) => {
          const status = i < passed ? "passed" : running && i === passed ? "running" : "queued";
          return (
            <li
              key={stage.id}
              className={cn(
                "grid grid-cols-[1.25rem_1fr_auto] items-center gap-x-3 rounded-sm px-2 py-2.5 transition-colors duration-(--duration-base) sm:grid-cols-[1.25rem_6.5rem_1fr_auto]",
                status === "running" && "border-signal bg-signal/10",
                status === "queued" && "text-muted-foreground",
              )}
            >
              <span aria-hidden className="flex justify-center">
                {status === "passed" ? (
                  <CheckIcon className="size-4 text-pass" strokeWidth={3} />
                ) : status === "running" ? (
                  <span className="text-signal-ink">{SPINNER[frame]}</span>
                ) : (
                  <span className="size-2 rounded-[1px] border border-current opacity-60" />
                )}
              </span>
              <span className={cn("font-medium", status !== "queued" && "text-foreground")}>
                {"name" in stage ? stage.name : stage.id}
              </span>
              <span className="hidden truncate text-muted-foreground sm:block">{t(stage.id)}</span>
              <span className="text-end text-xs tabular-nums">
                <span className="sr-only">{t(status)} </span>
                <span
                  aria-hidden
                  className={cn(status === "passed" ? "text-muted-foreground" : "text-transparent")}
                >
                  {stage.took}
                </span>
              </span>
            </li>
          );
        })}
      </ol>

      <div aria-hidden className="mx-4 mt-3 h-1 overflow-hidden rounded-full bg-secondary">
        <div
          className={cn(
            "h-full origin-left transition-[transform,background-color] duration-(--duration-slow) ease-(--ease-out-expo)",
            done ? "bg-pass" : "bg-signal",
          )}
          style={{ transform: `scaleX(${passed / STAGES.length})` }}
        />
      </div>

      <div className="flex min-h-14 items-center justify-between gap-3 px-4 py-3">
        <p
          className={cn(
            "flex items-center gap-2 text-sm transition-opacity duration-(--duration-slow)",
            done ? "opacity-100" : "opacity-0",
          )}
        >
          <CheckIcon aria-hidden className="size-4 text-pass" strokeWidth={3} />
          <span className="text-pass">{t("deployed")}</span>
          <span className="text-foreground">amdee.dev</span>
        </p>
        <Button variant="ghost" size="sm" className="font-mono text-xs" disabled={running} onClick={start}>
          <RotateCcwIcon aria-hidden />
          <span className="max-sm:sr-only">{t("rerun")}</span>
        </Button>
      </div>
      <p className="sr-only" aria-live="polite">
        {done ? t("done") : ""}
      </p>
    </TerminalFrame>
  );
}
