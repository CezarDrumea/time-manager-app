"use client";

import dynamic from "next/dynamic";

const ClockPanel = dynamic(() => import("@/components/clock-panel"), {
  ssr: false,
  loading: () => (
    <div className="rounded-3xl border border-slate-200 bg-white p-5">
      <p className="text-sm text-slate-600">Loading client clock component...</p>
    </div>
  ),
});

type ClockPanelLoaderProps = {
  initialIso: string;
};

export default function ClockPanelLoader({ initialIso }: ClockPanelLoaderProps) {
  return <ClockPanel initialIso={initialIso} />;
}
