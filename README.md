# Test Management

A lightweight React application for managing team test cases.

## Features

- Create, edit, and delete tests.
- Track each test by name, status, and last modified timestamp.
- Search tests by name.
- Filter tests by status.
- Sort by name, status, and last modified date.
- Persist data in browser local storage across page reloads.

## Tech Stack

- React
- TypeScript
- Vite
- Plain CSS
- Browser `localStorage`

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Data Model

```ts
type TestStatus = "waiting" | "passed" | "failed" | "skipped";

type TestCase = {
  id: string;
  name: string;
  status: TestStatus;
  lastModified: string;
};
```

The app stores tests under the `test-management.tests.v1` local storage key.
