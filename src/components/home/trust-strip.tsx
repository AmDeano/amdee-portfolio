import { getTranslations } from "next-intl/server";

// Text names only: no logos the owner doesn't hold rights to.
const ORGS = [
  { name: "TYTHON", key: "tython" },
  { name: "i-gouvernancia", key: "igouv" },
  { name: "RS Moto", key: "rsmoto" },
  { name: "EHEI", key: "ehei" },
] as const;

export async function TrustStrip() {
  const t = await getTranslations("home.trust");
  return (
    <section aria-labelledby="trust-title" className="border-b bg-secondary/50">
      <div className="mx-auto grid max-w-site gap-6 px-5 py-8 md:grid-cols-12 md:items-center">
        <h2 id="trust-title" className="text-sm font-semibold text-muted-foreground md:col-span-2">
          {t("title")}
        </h2>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4 md:col-span-10">
          {ORGS.map((org) => (
            <li key={org.key} className="flex flex-col gap-1">
              <span className="text-xl font-bold tracking-tight [font-stretch:118%]">{org.name}</span>
              <span className="font-mono text-[0.6875rem] text-muted-foreground">
                {t(`items.${org.key}`)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
