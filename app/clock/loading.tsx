export default function LoadingClock() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8">
      <div className="animate-pulse rounded-3xl border border-slate-200 bg-white p-6">
        <div className="h-3 w-32 rounded bg-slate-200" />
        <div className="mt-3 h-8 w-40 rounded bg-slate-200" />
        <div className="mt-3 h-4 w-full max-w-lg rounded bg-slate-200" />
      </div>
    </main>
  );
}
