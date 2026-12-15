import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-paper px-4 py-16">
      <div className="mx-auto max-w-3xl border border-ink p-8">
        <p className="kicker text-ink-soft">404 / Not found</p>
        <h1 className="mt-4 font-display text-6xl uppercase tracking-[-0.03em]">Missing page</h1>
        <p className="mt-4 max-w-md text-sm leading-7 text-ink-soft">This project story is not in the current issue. Check the project list or add the entry in <code>src/data/projects.ts</code>.</p>
        <Link href="/#projects" className="mt-8 inline-flex min-h-11 items-center border border-ink px-5 py-3 text-[0.68rem] font-semibold tracking-[0.2em] uppercase">Back to projects</Link>
      </div>
    </main>
  );
}