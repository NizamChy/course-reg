import { expect, test } from "vitest";
import { COURSES, dollars } from "./courses";
import { addCourse, canAdd, parsePlan, planTotals, removeCourse } from "./plan";

test("adding a course uses its hours and its price", () => {
  expect(planTotals(addCourse([], 1))).toMatchObject({ hours: 5, left: 15, cents: 4999 });
});

test("a course cannot be added twice", () => {
  expect(addCourse([1], 1)).toEqual([1]);
  expect(canAdd([1], 1)).toBe(false);
});

test("exactly 20 hours fit, and not one more", () => {
  const full = [1, 5, 6].reduce(addCourse, []); // 15 hours
  expect(planTotals(addCourse(full, 3)).left).toBe(2);
  expect(canAdd([1, 5, 6, 3], 7)).toBe(true); // 18 + 2
  const twenty = addCourse([1, 5, 6, 3], 7);
  expect(planTotals(twenty)).toMatchObject({ hours: 20, left: 0 });
  expect(addCourse(twenty, 9)).toEqual(twenty);
});

test("removing a course gives its hours back", () => {
  expect(planTotals(removeCourse([1, 7], 1))).toMatchObject({ hours: 2, left: 18, cents: 8999 });
});

test("prices add up without rounding errors", () => {
  expect(dollars(planTotals([1, 2, 3, 4]).cents)).toBe("$229.96");
  expect(dollars(0)).toBe("$0.00");
});

test("an unknown course is never added", () => {
  expect(addCourse([], 99)).toEqual([]);
});

test.each([null, "", "nope", "{}", "null", '["1"]', "[99]"])(
  "a damaged saved plan (%s) opens empty",
  (saved) => {
    expect(parsePlan(saved)).toEqual([]);
  },
);

test("a saved plan keeps its order and never goes over the limit", () => {
  expect(parsePlan("[7,1,1]")).toEqual([7, 1]);
  expect(planTotals(parsePlan(JSON.stringify(COURSES.map(({ id }) => id)))).hours).toBeLessThanOrEqual(20);
});
