// The real root layout (<html>, <body>) is src/app/[locale]/layout.tsx.
// This pass-through exists so src/app/not-found.tsx can handle non-localized URLs.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
