import type { Metadata } from "next";
import ClockPanelLoader from "@/components/clock-panel-loader";

export const metadata: Metadata = {
  title: "Clock",
  description: "A Next.js clock demo using dynamic import and an API Route Handler.",
};

export default function ClockPage() {
  const renderedAt = new Intl.DateTimeFormat("en-US", {
    dateStyle: "full",
    timeStyle: "medium",
  }).format(new Date());

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8">
      <header className="rounded-3xl border border-white/80 bg-white/85 p-6 shadow-[0_20px_50px_-30px_rgba(15,23,42,0.5)] backdrop-blur">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">Route: /clock</p>
        <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">Clock Demo</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          Page shell is server-rendered at {renderedAt}. The clock itself is a client-only component.
        </p>
      </header>

      <div className="mt-6">
        <ClockPanelLoader initialIso={new Date().toISOString()} />
      </div>
    </main>
  );
}
