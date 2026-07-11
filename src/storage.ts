import { TEST_STATUSES } from "./constants";
import type { TestCase, TestStatus } from "./types";

const STORAGE_KEY = "test-management.tests.v1";

const seedTests: TestCase[] = [
  {
    id: "seed-login-valid-credentials",
    name: "Login accepts valid credentials",
    status: "passed",
    lastModified: "2026-07-10T09:30:00.000Z",
  },
  {
    id: "seed-password-reset-email",
    name: "Password reset sends email",
    status: "waiting",
    lastModified: "2026-07-11T14:15:00.000Z",
  },
  {
    id: "seed-checkout-card-decline",
    name: "Checkout handles card decline",
    status: "failed",
    lastModified: "2026-07-12T16:45:00.000Z",
  },
  {
    id: "seed-profile-avatar-upload",
    name: "Profile avatar upload",
    status: "skipped",
    lastModified: "2026-07-13T08:20:00.000Z",
  },
];

export function loadTests(): TestCase[] {
  if (!canUseStorage()) {
    return getInitialTests();
  }

  const storedValue = window.localStorage.getItem(STORAGE_KEY);

  if (storedValue === null) {
    return getInitialTests();
  }

  try {
    const parsedValue: unknown = JSON.parse(storedValue);

    if (!Array.isArray(parsedValue)) {
      return getInitialTests();
    }

    if (parsedValue.length === 0) {
      return [];
    }

    const validTests = parsedValue.filter(isStoredTestCase).map(normalizeTestCase);

    return validTests.length > 0 ? validTests : getInitialTests();
  } catch {
    return getInitialTests();
  }
}

export function saveTests(tests: TestCase[]) {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tests));
}

export function getInitialTests(): TestCase[] {
  return seedTests.map((test) => ({ ...test }));
}

function canUseStorage() {
  return typeof window !== "undefined" && "localStorage" in window;
}

function isStoredTestCase(value: unknown): value is TestCase {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.id === "string" &&
    value.id.trim().length > 0 &&
    typeof value.name === "string" &&
    value.name.trim().length > 0 &&
    isTestStatus(value.status) &&
    typeof value.lastModified === "string" &&
    Number.isFinite(Date.parse(value.lastModified))
  );
}

function normalizeTestCase(test: TestCase): TestCase {
  return {
    id: test.id.trim(),
    name: test.name.trim(),
    status: test.status,
    lastModified: new Date(test.lastModified).toISOString(),
  };
}

function isTestStatus(value: unknown): value is TestStatus {
  return TEST_STATUSES.includes(value as TestStatus);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
