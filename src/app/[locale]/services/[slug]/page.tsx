import { notFound } from "next/navigation";

// Case studies / service landing pages are loaded from content/ in phase 2.
// Until then no slug exists, so every slug is a 404 (not a soft 200).
export default function Page() {
  notFound();
}
