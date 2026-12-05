import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="mx-auto max-w-xl px-6 py-24 text-center">
      <h1 className="text-3xl font-semibold tracking-[-0.02em] text-ink">
        Seite nicht gefunden
      </h1>
      <p className="mt-3 text-muted-foreground">
        Diese Adresse gibt es in der deutschen Fassung nicht.
      </p>
      <Link href="/de" className="mt-6 inline-block text-primary hover:underline">
        Zur deutschen Startseite
      </Link>
    </main>
  );
}
