import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-4xl flex-col items-center justify-center rounded-[2rem] border border-slate-200 bg-white p-10 text-center shadow-sm">
      <p className="text-sm uppercase tracking-[0.4em] text-slate-500">Page not found</p>
      <h1 className="mt-6 text-4xl font-semibold text-slate-900">We couldn&apos;t find that page.</h1>
      <p className="mt-4 text-slate-600">The page you are looking for may have been moved or no longer exists.</p>
      <Link href="/" className="mt-8 inline-flex rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">
        Back to Home
      </Link>
    </div>
  );
}
