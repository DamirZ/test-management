import type { TestStatus } from "./constants";

export type { TestStatus };

export type TestCase = {
  id: string;
  name: string;
  status: TestStatus;
  lastModified: string;
};
