"use client";

import { useEffect, useMemo, useState } from "react";

type ClockPanelProps = {
  initialIso: string;
};

type NowApiResponse = {
  iso: string;
  unix: number;
  locale: string;
  timezone: string;
};

const TIME_ZONES = [
  { label: "Chisinau", value: "Europe/Chisinau" },
  { label: "Bucuresti", value: "Europe/Bucharest" },
  { label: "Tokyo", value: "Asia/Tokyo" },
  { label: "Paris", value: "Europe/Paris" },
  { label: "UTC", value: "UTC" },
];

export default function ClockPanel({ initialIso }: ClockPanelProps) {
  const [now, setNow] = useState(() => new Date(initialIso));
  const [running, setRunning] = useState(true);
  const [timeZone, setTimeZone] = useState("Europe/Chisinau");
  const [apiData, setApiData] = useState<NowApiResponse | null>(null);
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!running) {
      return;
    }

    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => window.clearInterval(timer);
  }, [running]);

  const timeLabel = useMemo(
    () =>
      new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
        timeZone,
      }).format(now),
    [now, timeZone],
  );

  const dateLabel = useMemo(
    () =>
      new Intl.DateTimeFormat("en-US", {
        dateStyle: "full",
        timeZone,
      }).format(now),
    [now, timeZone],
  );

  async function syncFromApi() {
    setFetching(true);
    setError("");

    try {
      const response = await fetch("/api/now", { cache: "no-store" });
      if (!response.ok) {
        throw new Error(`Request failed (${response.status})`);
      }

      const data = (await response.json()) as NowApiResponse;
      setApiData(data);
      setNow(new Date(data.iso));
    } catch {
      setError("Could not fetch /api/now");
    } finally {
      setFetching(false);
    }
  }

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_20px_50px_-30px_rgba(15,23,42,0.4)]">
      <h2 className="text-lg font-semibold">Interactive Clock (Client Component)</h2>
      <p className="mt-1 text-sm text-slate-600">
        This widget is loaded with <code>dynamic()</code> and <code>ssr: false</code>.
      </p>

      <div className="mt-5 rounded-2xl bg-slate-900 p-5 text-slate-50">
        <p className="text-xs uppercase tracking-[0.18em] text-sky-300">Selected Time Zone</p>
        <p className="mt-1 text-sm font-medium">{timeZone}</p>
        <p className="mt-4 text-4xl font-semibold tabular-nums">{timeLabel}</p>
        <p className="mt-2 text-sm text-slate-300">{dateLabel}</p>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto_auto]">
        <select
          value={timeZone}
          onChange={(event) => setTimeZone(event.target.value)}
          className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700"
        >
          {TIME_ZONES.map((zone) => (
            <option key={zone.value} value={zone.value}>
              {zone.label}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => setRunning((current) => !current)}
          className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
        >
          {running ? "Pause clock" : "Resume clock"}
        </button>

        <button
          type="button"
          onClick={syncFromApi}
          disabled={fetching}
          className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50"
        >
          {fetching ? "Syncing..." : "Sync from /api/now"}
        </button>
      </div>

      {error ? <p className="mt-3 text-sm text-rose-600">{error}</p> : null}

      {apiData ? (
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">
          <p className="font-medium">Last API payload</p>
          <p className="mt-1">ISO: {apiData.iso}</p>
          <p>Unix: {apiData.unix}</p>
          <p>Server Locale: {apiData.locale}</p>
          <p>Server Time Zone: {apiData.timezone}</p>
        </div>
      ) : null}
    </section>
  );
}
