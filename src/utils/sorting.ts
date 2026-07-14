import type { TestCase, TestStatus } from "../types";

export type SortField = "name" | "status" | "lastModified";
export type SortDirection = "asc" | "desc";

export type SortConfig = {
  field: SortField;
  direction: SortDirection;
};

const STATUS_ORDER: Record<TestStatus, number> = {
  waiting: 0,
  passed: 1,
  failed: 2,
  skipped: 3,
};

export function sortTests(tests: TestCase[], sortConfig: SortConfig) {
  return [...tests].sort((firstTest, secondTest) => {
    const comparison = compareTests(firstTest, secondTest, sortConfig.field);

    return sortConfig.direction === "asc" ? comparison : comparison * -1;
  });
}

function compareTests(
  firstTest: TestCase,
  secondTest: TestCase,
  field: SortField,
) {
  if (field === "name") {
    return firstTest.name.localeCompare(secondTest.name, undefined, {
      sensitivity: "base",
    });
  }

  if (field === "status") {
    return STATUS_ORDER[firstTest.status] - STATUS_ORDER[secondTest.status];
  }

  return (
    new Date(firstTest.lastModified).getTime() -
    new Date(secondTest.lastModified).getTime()
  );
}
