import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  return (
    <div className="mx-auto max-w-5xl px-5 py-24">
      <h1 className="text-3xl font-semibold tracking-tight">{t("title")}</h1>
      <p className="mt-3 max-w-prose text-muted-foreground">{t("body")}</p>
      <Link href="/" className="mt-6 inline-block underline underline-offset-4">
        {t("home")}
      </Link>
    </div>
  );
}
