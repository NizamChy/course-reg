import { dollars, type Course } from "@/lib/courses";
import { LIMIT, type planTotals } from "@/lib/plan";

interface Props {
  totals: ReturnType<typeof planTotals>;
  /** The course under the pointer, shown as an outline where it would go. */
  preview: Course | null;
  onRemove: (id: number) => void;
  onClear: () => void;
}

/** The semester drawn to scale: 20 hours tall, and each course as tall as its hours. */
export const Semester = ({ totals: { courses, hours, left, cents }, preview, onRemove, onClear }: Props) => (
  <section id="semester" aria-labelledby="semester-title" className="scroll-mt-4">
    <div className="flex items-baseline justify-between">
      <h2 id="semester-title" className="text-2xl font-bold">
        Your semester
      </h2>
      {courses.length > 0 && (
        <button type="button" onClick={onClear} className="py-2 text-sm underline underline-offset-4">
          Clear
        </button>
      )}
    </div>

    <ol
      className="mt-3 flex h-[560px] flex-col border-2 border-ink bg-[length:100%_5%]"
      style={{ backgroundImage: "linear-gradient(#cfd9e6 1px, transparent 1px)" }}
    >
      {courses.map((course) => (
        <li
          key={course.id}
          style={{ height: `${(course.hours / LIMIT) * 100}%`, backgroundColor: course.colour }}
          className="flex items-center gap-2 border-b-2 border-white pl-3 text-white"
        >
          <span className="min-w-0 flex-1 text-sm font-semibold leading-tight">{course.name}</span>
          <span className="shrink-0 text-sm tabular-nums">{course.hours} h</span>
          <button
            type="button"
            onClick={() => onRemove(course.id)}
            aria-label={`Remove ${course.name}`}
            className="h-11 w-11 shrink-0 text-xl leading-none hover:bg-black/25 focus-visible:-outline-offset-4 focus-visible:outline-white"
          >
            ×
          </button>
        </li>
      ))}
      {preview && (
        <li
          aria-hidden
          style={{ height: `${(preview.hours / LIMIT) * 100}%`, borderColor: preview.colour }}
          className="flex items-center border-2 border-dashed bg-white/80 pl-3 text-sm"
        >
          {preview.name}
        </li>
      )}
      {courses.length === 0 && !preview && (
        <li className="m-auto max-w-48 bg-white px-3 py-2 text-center text-ink-soft">
          Add a course and it takes its place here.
        </li>
      )}
    </ol>

    <dl className="mt-4 grid grid-cols-[1fr_auto] gap-y-1 tabular-nums" aria-live="polite">
      <dt>Credit hours</dt>
      <dd className="text-right font-semibold">
        {hours} of {LIMIT}
      </dd>
      <dt>Still free</dt>
      <dd className="text-right font-semibold">{left}</dd>
      <dt className="pt-2 text-lg">Total price</dt>
      <dd className="pt-2 text-right text-lg font-bold">{dollars(cents)}</dd>
    </dl>
  </section>
);
