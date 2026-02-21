import type { Metadata } from "next";
import StudentPlanner from "@/components/student-planner";

export const metadata: Metadata = {
  title: "Student Planner",
  description: "Plan your study tasks with a simple time-block workflow using App Router.",
};

export default function StudentPlannerPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8">
      <header className="rounded-3xl border border-white/80 bg-white/85 p-6 shadow-[0_20px_50px_-30px_rgba(15,23,42,0.5)] backdrop-blur">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">Route: /student-planner</p>
        <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">Student Planner</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          This route renders planner content from a Client Component while the page shell stays server-rendered.
        </p>
      </header>

      <div className="mt-6 flex flex-col gap-6">
        <StudentPlanner />
      </div>
    </main>
  );
}
