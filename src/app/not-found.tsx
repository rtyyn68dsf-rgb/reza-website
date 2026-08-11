import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-1 flex-col items-center justify-center bg-background px-4 text-center">
      <p className="text-[0.8rem] uppercase tracking-[0.24em] text-gold">404</p>
      <h1 className="mt-3 text-2xl">Deze pagina bestaat niet</h1>
      <p className="mt-2 max-w-md text-muted-foreground">
        De pagina die u zoekt is niet gevonden of is verplaatst.
      </p>
      <Link href="/" className="mt-6 text-gold underline underline-offset-4">
        Terug naar home
      </Link>
    </main>
  );
}
