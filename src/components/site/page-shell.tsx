import { getTranslations } from "next-intl/server";

// Placeholder body for pages whose content arrives in phase 2.
export async function PageShell({ title }: { title: string }) {
  const t = await getTranslations("pages");
  return (
    <div className="mx-auto max-w-5xl px-5 py-16">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
      <p className="mt-3 max-w-prose text-muted-foreground">{t("pending")}</p>
    </div>
  );
}
