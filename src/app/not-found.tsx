import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-6">
      <div className="text-center">
        <p className="font-mono text-6xl font-bold text-accent-cyan">404</p>
        <h1 className="mt-4 text-2xl font-bold text-foreground">
          Page Not Found
        </h1>
        <p className="mt-2 font-mono text-sm text-foreground-subtle">
          $ find / -name &quot;page&quot; — No such file or directory
        </p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-lg border border-accent-cyan bg-accent-cyan/10 px-6 py-2.5 font-mono text-sm text-accent-cyan transition-colors hover:bg-accent-cyan/20"
        >
          Go Home
        </Link>
      </div>
    </main>
  );
}
