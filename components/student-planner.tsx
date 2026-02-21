"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

type Task = {
  id: string;
  title: string;
  course: string;
  estimate: number;
  slot: string | null;
  done: boolean;
};

const TIME_SLOTS = ["08:00", "09:30", "11:00", "13:00", "14:30", "16:00", "19:00"];
const STORAGE_KEY = "student-time-manager-v1";

const starterTasks: Task[] = [
  {
    id: "task-1",
    title: "Review chapter notes",
    course: "Math",
    estimate: 45,
    slot: "09:30",
    done: false,
  },
  {
    id: "task-2",
    title: "Finish mini project checkpoint",
    course: "Web Dev",
    estimate: 60,
    slot: "13:00",
    done: false,
  },
  {
    id: "task-3",
    title: "Read 12 pages",
    course: "History",
    estimate: 30,
    slot: null,
    done: false,
  },
];

function prettyHours(minutes: number) {
  return `${(minutes / 60).toFixed(1)}h`;
}

export default function StudentPlanner() {
  const [tasks, setTasks] = useState<Task[]>(starterTasks);
  const [title, setTitle] = useState("");
  const [course, setCourse] = useState("");
  const [estimate, setEstimate] = useState(30);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      setReady(true);
      return;
    }

    try {
      const parsed = JSON.parse(saved) as Task[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        setTasks(parsed);
      }
    } catch {
      // Ignore corrupted state and keep starter tasks.
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    if (!ready) {
      return;
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks, ready]);

  const scheduledMinutes = useMemo(
    () => tasks.filter((task) => task.slot).reduce((sum, task) => sum + task.estimate, 0),
    [tasks],
  );
  const completedCount = useMemo(() => tasks.filter((task) => task.done).length, [tasks]);
  const completion = tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100);
  const focusTask = useMemo(
    () => tasks.find((task) => task.slot && !task.done) ?? tasks.find((task) => !task.done),
    [tasks],
  );

  function handleAddTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) {
      return;
    }

    setTasks((current) => [
      {
        id: `task-${Date.now()}`,
        title: cleanTitle,
        course: course.trim() || "General",
        estimate: Math.max(15, estimate),
        slot: null,
        done: false,
      },
      ...current,
    ]);
    setTitle("");
    setCourse("");
    setEstimate(30);
  }

  function toggleDone(id: string) {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, done: !task.done } : task)),
    );
  }

  function assignSlot(id: string, slot: string) {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, slot: slot || null } : task)),
    );
  }

  return (
    <>
      <section className="grid gap-4 sm:grid-cols-3">
        <article className="rounded-2xl bg-slate-900 p-4 text-slate-50 shadow-lg">
          <p className="text-xs uppercase tracking-[0.18em] text-sky-300">Today&apos;s Plan</p>
          <p className="mt-2 text-3xl font-semibold">{prettyHours(scheduledMinutes)}</p>
          <p className="mt-1 text-sm text-slate-300">{tasks.filter((task) => task.slot).length} tasks scheduled</p>
        </article>
        <article className="rounded-2xl bg-white p-4 shadow-lg">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Completion</p>
          <p className="mt-2 text-3xl font-semibold text-emerald-700">{completion}%</p>
          <p className="mt-1 text-sm text-slate-600">
            {completedCount} of {tasks.length} tasks done
          </p>
        </article>
        <article className="rounded-2xl bg-white p-4 shadow-lg">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Next Focus</p>
          <p className="mt-2 line-clamp-2 text-lg font-semibold">{focusTask ? focusTask.title : "All complete"}</p>
          <p className="mt-1 text-sm text-slate-600">{focusTask ? focusTask.course : "Good work today."}</p>
        </article>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <article className="rounded-3xl bg-white p-5 shadow-[0_20px_50px_-30px_rgba(15,23,42,0.4)]">
          <h2 className="text-lg font-semibold">Inbox</h2>
          <p className="mt-1 text-sm text-slate-600">Capture tasks quickly, then place them in time blocks.</p>

          <form onSubmit={handleAddTask} className="mt-4 space-y-3">
            <input
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-sky-500"
              placeholder="Task title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-sky-500"
                placeholder="Course"
                value={course}
                onChange={(event) => setCourse(event.target.value)}
              />
              <input
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-sky-500"
                type="number"
                min={15}
                step={15}
                value={estimate}
                onChange={(event) => setEstimate(Number(event.target.value))}
              />
            </div>
            <button
              className="w-full rounded-xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
              type="submit"
            >
              Add Task
            </button>
          </form>

          <ul className="mt-4 space-y-2">
            {tasks.map((task) => (
              <li key={task.id} className="rounded-xl border border-slate-200 p-3">
                <div className="flex items-start justify-between gap-2">
                  <label className="flex min-w-0 items-start gap-2">
                    <input type="checkbox" checked={task.done} onChange={() => toggleDone(task.id)} className="mt-1" />
                    <span className={task.done ? "text-sm text-slate-400 line-through" : "text-sm font-medium"}>
                      {task.title}
                    </span>
                  </label>
                  <span className="shrink-0 rounded-md bg-slate-100 px-2 py-1 text-xs">{task.estimate}m</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                  <span>{task.course}</span>
                  <select
                    value={task.slot ?? ""}
                    onChange={(event) => assignSlot(task.id, event.target.value)}
                    className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs text-slate-700"
                  >
                    <option value="">No slot</option>
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </li>
            ))}
          </ul>
        </article>

        <article className="rounded-3xl bg-white p-5 shadow-[0_20px_50px_-30px_rgba(15,23,42,0.4)]">
          <h2 className="text-lg font-semibold">Today Timeline</h2>
          <p className="mt-1 text-sm text-slate-600">Plan each block with one or two realistic tasks.</p>

          <ul className="mt-4 space-y-2">
            {TIME_SLOTS.map((slot) => {
              const slotTasks = tasks.filter((task) => task.slot === slot);
              return (
                <li key={slot} className="grid grid-cols-[64px_1fr] gap-3 rounded-xl border border-slate-200 p-3">
                  <p className="text-sm font-semibold text-slate-700">{slot}</p>
                  <div className="space-y-2">
                    {slotTasks.length === 0 ? (
                      <p className="rounded-lg border border-dashed border-slate-200 px-3 py-2 text-xs text-slate-400">
                        Empty block
                      </p>
                    ) : (
                      slotTasks.map((task) => (
                        <div
                          key={task.id}
                          className={
                            task.done
                              ? "rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700"
                              : "rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-700"
                          }
                        >
                          {task.title}
                        </div>
                      ))
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </article>
      </section>
    </>
  );
}
