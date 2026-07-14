import type { TestCase, TestStatus } from "../types";

export type StatusFilter = TestStatus | "all";

export function filterTests(
  tests: TestCase[],
  searchQuery: string,
  statusFilter: StatusFilter,
) {
  const normalizedSearch = searchQuery.trim().toLowerCase();

  return tests.filter((test) => {
    const matchesName =
      normalizedSearch.length === 0 ||
      test.name.toLowerCase().includes(normalizedSearch);
    const matchesStatus =
      statusFilter === "all" || test.status === statusFilter;

    return matchesName && matchesStatus;
  });
}
