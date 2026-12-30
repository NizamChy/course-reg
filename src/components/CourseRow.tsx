import { dollars, type Course } from "@/lib/courses";

interface Props {
  course: Course;
  chosen: boolean;
  fits: boolean;
  left: number;
  onAdd: () => void;
  onRemove: () => void;
  onPreview: (on: boolean) => void;
}

const button = "h-11 w-full rounded font-semibold sm:w-32";

export const CourseRow = ({ course, chosen, fits, left, onAdd, onRemove, onPreview }: Props) => (
  <li
    className="grid grid-cols-[88px_1fr] items-center gap-x-4 gap-y-3 border-b border-rule py-5 sm:grid-cols-[150px_1fr_8rem] sm:gap-x-6"
    onMouseEnter={() => onPreview(true)}
    onMouseLeave={() => onPreview(false)}
  >
    <img
      src={course.image}
      alt=""
      width={282}
      height={144}
      loading="lazy"
      className="aspect-[4/3] w-full rounded object-cover sm:aspect-[3/2]"
    />
    <div>
      <h3 className="text-lg font-bold leading-snug">{course.name}</h3>
      <p className="mt-0.5 text-ink-soft">{course.description}</p>
      <p className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 tabular-nums">
        <span className="flex items-center gap-2">
          <span aria-hidden className="flex gap-0.5">
            {Array.from({ length: course.hours }, (_, hour) => (
              <span key={hour} className="h-4 w-2" style={{ backgroundColor: course.colour }} />
            ))}
          </span>
          {course.hours} hours
        </span>
        <span className="font-semibold">{dollars(course.cents)}</span>
      </p>
    </div>
    <div className="col-span-2 sm:col-span-1">
      {chosen ? (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${course.name}`}
          className={`${button} border-2 border-blue text-blue hover:bg-blue-tint`}
        >
          Remove
        </button>
      ) : fits ? (
        <button
          type="button"
          onClick={onAdd}
          onFocus={() => onPreview(true)}
          onBlur={() => onPreview(false)}
          aria-label={`Add ${course.name}`}
          className={`${button} bg-blue text-white hover:bg-ink`}
        >
          Add
        </button>
      ) : (
        <p className="text-sm text-ink-soft sm:text-center">
          Does not fit: {left} {left === 1 ? "hour" : "hours"} left
        </p>
      )}
    </div>
  </li>
);
