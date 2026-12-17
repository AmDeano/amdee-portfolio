import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

// Validated at build/boot. Phase 3 adds server secrets (Resend, Neon, Upstash, Turnstile, GitHub).
export const env = createEnv({
  server: {},
  client: {
    NEXT_PUBLIC_SITE_URL: z.url().default("http://localhost:3000"),
    NEXT_PUBLIC_UMAMI_ORIGIN: z.url().optional(),
  },
  runtimeEnv: {
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    NEXT_PUBLIC_UMAMI_ORIGIN: process.env.NEXT_PUBLIC_UMAMI_ORIGIN,
  },
  emptyStringAsUndefined: true,
});
