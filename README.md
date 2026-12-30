# Course Registration

[![CI](https://github.com/NizamChy/course-reg/actions/workflows/ci.yml/badge.svg)](https://github.com/NizamChy/course-reg/actions/workflows/ci.yml)

Plan a semester: pick computer science courses within 20 credit hours.

**[Live site](https://course-reg-cs.netlify.app)**

## Features

- The semester is drawn to scale, and each course takes as much room as its credit hours.
- Point at a course to see where it would go.
- Courses that no longer fit say so, with the hours that are left.
- The total price and hours are always up to date.
- Your choices are kept in the browser.

## Tech stack

React, TypeScript, Vite, Tailwind CSS, Vitest, ESLint and Prettier. Hosted on Netlify. There is no server or database.

## Getting started

You need Node.js 22.

```bash
git clone https://github.com/NizamChy/course-reg.git
cd course-reg
npm install
npm run dev
```

Open `http://localhost:5173`. No configuration is needed.

## Changing the courses

Courses are in `src/lib/courses.ts`, with prices in cents. The limit of 20 hours is in `src/lib/plan.ts`.

## Checks

```bash
npm run lint
npm run format:check
npm run typecheck
npm test
npm run build
```

GitHub Actions runs the same checks on every pull request.
