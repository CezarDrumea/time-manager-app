import Link from "next/link";

const demos = [
  {
    title: "Student Planner",
    href: "/student-planner",
    description:
      "Client component with local state and localStorage persistence, mounted as an App Router page.",
  },
  {
    title: "Clock",
    href: "/clock",
    description: "Dynamic imported client widget with an API Route Handler at /api/now.",
  },
];

const nextFeatures = [
  "App Router routes: /student-planner and /clock",
  "Route Metadata per page",
  "Route-level loading UI (loading.tsx)",
  "Server and Client component split",
  "Dynamic import with ssr: false",
  "API Route Handler: /api/now",
];

export default function Home() {
  const renderedAt = new Intl.DateTimeFormat("en-US", {
    dateStyle: "full",
    timeStyle: "medium",
  }).format(new Date());

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8">
      <section className="rounded-3xl border border-white/80 bg-white/85 p-6 shadow-[0_20px_50px_-30px_rgba(15,23,42,0.45)] backdrop-blur">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">Next.js Demo App</p>
        <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">Student Time Manager</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          This homepage is a Server Component. It rendered on: <span className="font-medium">{renderedAt}</span>
        </p>
      </section>

      <section className="mt-6 grid gap-4 md:grid-cols-2">
        {demos.map((demo) => (
          <article
            key={demo.href}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_20px_40px_-35px_rgba(15,23,42,0.55)]"
          >
            <h2 className="text-lg font-semibold">{demo.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{demo.description}</p>
            <Link
              href={demo.href}
              className="mt-4 inline-flex rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-700"
            >
              Open {demo.title}
            </Link>
          </article>
        ))}
      </section>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="text-lg font-semibold">Next.js Features Included</h2>
        <ul className="mt-3 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
          {nextFeatures.map((feature) => (
            <li key={feature} className="rounded-lg bg-slate-50 px-3 py-2">
              {feature}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
