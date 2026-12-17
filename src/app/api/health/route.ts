// Liveness probe for uptime checks, Docker HEALTHCHECK and the OCI deploy.
export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({ status: "ok" }, { headers: { "Cache-Control": "no-store" } });
}
