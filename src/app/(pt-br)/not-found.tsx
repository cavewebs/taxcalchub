import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="mx-auto max-w-xl px-6 py-24 text-center">
      <h1 className="text-3xl font-semibold tracking-[-0.02em] text-ink">
        Página não encontrada
      </h1>
      <p className="mt-3 text-muted-foreground">
        Esse endereço não existe nesta versão em português.
      </p>
      <Link href="/pt-br" className="mt-6 inline-block text-primary hover:underline">
        Voltar ao início em português
      </Link>
    </main>
  );
}
