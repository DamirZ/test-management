export const TEST_STATUSES = ["waiting", "passed", "failed", "skipped"] as const;

export type TestStatus = (typeof TEST_STATUSES)[number];

export const STATUS_LABELS: Record<TestStatus, string> = {
  waiting: "Waiting",
  passed: "Passed",
  failed: "Failed",
  skipped: "Skipped",
};
