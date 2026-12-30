import { useEffect, useState } from "react";
import { CourseRow } from "@/components/CourseRow";
import { Semester } from "@/components/Semester";
import { COURSES, dollars } from "@/lib/courses";
import { addCourse, canAdd, LIMIT, parsePlan, planTotals, removeCourse, type Plan } from "@/lib/plan";

const KEY = "course-reg-plan";

const readPlan = () => {
  try {
    return parsePlan(localStorage.getItem(KEY));
  } catch {
    return []; // Storage is blocked: the plan lasts until the page is closed.
  }
};

export const App = () => {
  const [plan, setPlan] = useState<Plan>(readPlan);
  const [hovered, setHovered] = useState<number | null>(null);
  const totals = planTotals(plan);
  const preview =
    hovered !== null && canAdd(plan, hovered) ? (COURSES.find(({ id }) => id === hovered) ?? null) : null;

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(plan));
    } catch {
      // See readPlan().
    }
  }, [plan]);

  return (
    <>
      <header className="bg-blue text-white">
        <div className="mx-auto max-w-6xl px-5 py-10 md:py-14">
          <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">Course registration</h1>
          <p className="mt-3 max-w-xl text-lg">
            Choose your courses for the semester, up to {LIMIT} credit hours.
          </p>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-12 px-5 py-8 lg:grid-cols-[1fr_320px]">
        <section aria-labelledby="courses-title">
          <h2 id="courses-title" className="text-2xl font-bold">
            Courses
          </h2>
          <ul>
            {COURSES.map((course) => (
              <CourseRow
                key={course.id}
                course={course}
                chosen={plan.includes(course.id)}
                fits={canAdd(plan, course.id)}
                left={totals.left}
                onAdd={() => setPlan((current) => addCourse(current, course.id))}
                onRemove={() => setPlan((current) => removeCourse(current, course.id))}
                onPreview={(on) => setHovered(on ? course.id : null)}
              />
            ))}
          </ul>
        </section>
        <aside>
          <div className="lg:sticky lg:top-4">
            <Semester
              totals={totals}
              preview={preview}
              onRemove={(id) => setPlan((current) => removeCourse(current, id))}
              onClear={() => setPlan([])}
            />
          </div>
        </aside>
      </main>

      <footer className="border-t border-rule px-5 pb-24 pt-6 text-center text-sm text-ink-soft lg:pb-6">
        A practice project by Nizam Chowdhury. Your choices stay in this browser.
      </footer>

      {plan.length > 0 && (
        <a href="#semester" className="fixed inset-x-0 bottom-0 bg-ink text-white lg:hidden">
          <span className="flex h-2 bg-white/30" aria-hidden>
            {totals.courses.map((course) => (
              <span
                key={course.id}
                className="border-r border-ink"
                style={{ width: `${(course.hours / LIMIT) * 100}%`, backgroundColor: "#7db4ff" }}
              />
            ))}
          </span>
          <span className="flex h-14 items-center justify-between px-5 font-semibold tabular-nums">
            <span>
              {totals.hours} of {LIMIT} hours
            </span>
            <span>{dollars(totals.cents)}</span>
          </span>
        </a>
      )}
    </>
  );
};
