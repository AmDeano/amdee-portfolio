"use client";

import { Command, CornerDownLeft } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

type Item = { id: string; group: string; label: string; run: () => void };

// Section anchors on the home page, in page order.
const SECTIONS = [
  { hash: "services", key: "services" },
  { hash: "work", key: "projects" },
  { hash: "experience", key: "about" },
  { hash: "github", key: "github" },
] as const;

const noop = () => () => {};
// Server and first paint say "Ctrl"; Apple devices switch to ⌘ after hydration.
const useIsMac = () =>
  useSyncExternalStore(
    noop,
    () => /Mac|iPhone|iPad/.test(navigator.platform),
    () => false,
  );

export function CommandPalette() {
  const isMac = useIsMac();
  const t = useTranslations("home.palette");
  const tNav = useTranslations("nav");
  const tLocale = useTranslations("locale");
  const tTheme = useTranslations("theme");
  const tHome = useTranslations("home");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const { setTheme } = useTheme();

  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listId = useId();

  const close = () => dialog.current?.close();
  const open = () => {
    setQuery("");
    setActive(0);
    dialog.current?.showModal();
    input.current?.focus();
  };

  const items: Item[] = useMemo(() => {
    const sectionLabel = (key: (typeof SECTIONS)[number]["key"]) =>
      key === "github" ? tHome("github.title") : key === "about" ? tHome("experience.title") : tNav(key);
    return [
      ...SECTIONS.map((s) => ({
        id: `section-${s.hash}`,
        group: t("sections"),
        label: sectionLabel(s.key),
        run: () => {
          if (pathname === "/") document.getElementById(s.hash)?.scrollIntoView();
          else router.push(`/#${s.hash}`);
        },
      })),
      ...routing.locales.map((l) => ({
        id: `locale-${l}`,
        group: t("language"),
        label: tLocale(l),
        run: () => router.replace(pathname, { locale: l }),
      })),
      ...(["light", "dark", "system"] as const).map((th) => ({
        id: `theme-${th}`,
        group: t("theme"),
        label: tTheme(th),
        run: () => setTheme(th),
      })),
    ];
  }, [t, tNav, tLocale, tTheme, tHome, pathname, router, setTheme]);

  const q = query.trim().toLowerCase();
  const results = q ? items.filter((i) => `${i.group} ${i.label}`.toLowerCase().includes(q)) : items;
  const current = Math.min(active, Math.max(results.length - 1, 0));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) close();
        else open();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const runAt = (index: number) => {
    const item = results[index];
    if (!item) return;
    close();
    item.run();
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive((current + step + results.length) % Math.max(results.length, 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      runAt(current);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label={t("open")}
        aria-keyshortcuts="Control+K Meta+K"
        className="inline-flex h-8 items-center gap-1 rounded-md border border-foreground/15 px-2 font-mono text-xs text-muted-foreground hover:text-foreground"
      >
        {isMac ? <Command aria-hidden className="size-3.5" /> : <span aria-hidden>Ctrl</span>}K
      </button>

      <dialog
        ref={dialog}
        aria-label={t("title")}
        lang={locale}
        onClick={(e) => e.target === dialog.current && close()}
        className="m-auto mt-[12vh] w-[min(36rem,calc(100vw-2rem))] rounded-lg border bg-popover p-0 text-popover-foreground shadow-raised backdrop:bg-background/70"
      >
        <div className="flex items-center gap-2 border-b px-4">
          <span aria-hidden className="font-mono text-sm text-signal-ink">
            $
          </span>
          <input
            ref={input}
            role="combobox"
            aria-expanded
            aria-controls={listId}
            aria-activedescendant={results[current] ? `${listId}-${results[current].id}` : undefined}
            aria-autocomplete="list"
            aria-label={t("placeholder")}
            placeholder={t("placeholder")}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onInputKey}
            className="h-12 w-full bg-transparent font-mono text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        <ul id={listId} role="listbox" aria-label={t("title")} className="max-h-80 overflow-y-auto p-2">
          {results.length === 0 && (
            <li className="px-3 py-6 text-center text-sm text-muted-foreground">{t("empty")}</li>
          )}
          {results.map((item, i) => (
            <li
              key={item.id}
              id={`${listId}-${item.id}`}
              role="option"
              aria-selected={i === current}
              onMouseMove={() => setActive(i)}
              onClick={() => runAt(i)}
              className={cn(
                "flex cursor-pointer items-center justify-between gap-3 rounded-sm px-3 py-2 text-sm",
                i === current && "bg-signal/15",
              )}
            >
              <span>
                <span className="me-2 font-mono text-xs text-muted-foreground">{item.group}</span>
                {item.label}
              </span>
              {i === current && <CornerDownLeft aria-hidden className="size-3.5 text-muted-foreground" />}
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
