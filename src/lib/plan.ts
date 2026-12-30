import { COURSES } from "./courses";

export const LIMIT = 20;

/** The ids of the chosen courses, in the order they were added. */
export type Plan = number[];

export const planTotals = (plan: Plan) => {
  const courses = plan.flatMap((id) => COURSES.find((course) => course.id === id) ?? []);
  const hours = courses.reduce((sum, course) => sum + course.hours, 0);
  return {
    courses,
    hours,
    left: LIMIT - hours,
    cents: courses.reduce((sum, course) => sum + course.cents, 0),
  };
};

export const canAdd = (plan: Plan, id: number) => {
  const course = COURSES.find((candidate) => candidate.id === id);
  return !!course && !plan.includes(id) && course.hours <= planTotals(plan).left;
};

export const addCourse = (plan: Plan, id: number): Plan => (canAdd(plan, id) ? [...plan, id] : plan);
export const removeCourse = (plan: Plan, id: number): Plan => plan.filter((chosen) => chosen !== id);

/** Reads a plan saved in the browser, which may be old or damaged. */
export const parsePlan = (saved: string | null): Plan => {
  try {
    const ids: unknown = JSON.parse(saved ?? "[]");
    return Array.isArray(ids) ? ids.reduce<Plan>(addCourse, []) : [];
  } catch {
    return [];
  }
};
