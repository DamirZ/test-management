import { useEffect, useMemo, useState } from "react";
import TestForm, { type TestFormValues } from "./components/TestForm";
import TestTable from "./components/TestTable";
import { STATUS_LABELS, TEST_STATUSES } from "./constants";
import { loadTests, saveTests } from "./storage";
import type { TestCase, TestStatus } from "./types";

function App() {
  const [tests, setTests] = useState(loadTests);
  const [editingTestId, setEditingTestId] = useState<string | null>(null);

  useEffect(() => {
    saveTests(tests);
  }, [tests]);

  const editingTest =
    tests.find((test) => test.id === editingTestId) ?? null;

  const statusCounts = useMemo(() => {
    return TEST_STATUSES.reduce(
      (counts, status) => {
        counts[status] = tests.filter((test) => test.status === status).length;
        return counts;
      },
      {
        waiting: 0,
        passed: 0,
        failed: 0,
        skipped: 0,
      } satisfies Record<TestStatus, number>,
    );
  }, [tests]);

  const testCountLabel = `${tests.length} ${tests.length === 1 ? "test" : "tests"}`;

  function handleSubmitTest(values: TestFormValues) {
    const modifiedAt = new Date().toISOString();

    if (editingTestId !== null) {
      setTests((currentTests) =>
        currentTests.map((test) =>
          test.id === editingTestId
            ? {
                ...test,
                name: values.name,
                status: values.status,
                lastModified: modifiedAt,
              }
            : test,
        ),
      );
      setEditingTestId(null);
      return;
    }

    const newTest: TestCase = {
      id: createTestId(),
      name: values.name,
      status: values.status,
      lastModified: modifiedAt,
    };

    setTests((currentTests) => [newTest, ...currentTests]);
  }

  function handleDeleteTest(testId: string) {
    const test = tests.find((currentTest) => currentTest.id === testId);
    const testName = test?.name ?? "this test";

    if (!window.confirm(`Delete "${testName}"?`)) {
      return;
    }

    setTests((currentTests) =>
      currentTests.filter((currentTest) => currentTest.id !== testId),
    );

    if (editingTestId === testId) {
      setEditingTestId(null);
    }
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">Quality workspace</p>
          <h1>Test Management</h1>
        </div>
        <div className="summary-pill" aria-label="Total tests">
          {testCountLabel}
        </div>
      </header>

      <main className="app-main" aria-labelledby="tests-heading">
        <TestForm
          editingTest={editingTest}
          onCancelEdit={() => setEditingTestId(null)}
          onSubmit={handleSubmitTest}
        />

        <section className="table-section">
          <div className="section-heading">
            <div>
              <h2 id="tests-heading">Tests</h2>
              <p>{testCountLabel} saved</p>
            </div>
          </div>

          {tests.length > 0 ? (
            <>
              <div className="status-overview" aria-label="Test status overview">
                {TEST_STATUSES.map((status) => (
                  <div className="status-card" key={status}>
                    <span>{STATUS_LABELS[status]}</span>
                    <strong>{statusCounts[status]}</strong>
                  </div>
                ))}
              </div>
              <TestTable
                onDeleteTest={handleDeleteTest}
                onEditTest={setEditingTestId}
                tests={tests}
              />
            </>
          ) : (
            <div className="empty-state">
              <h3>No tests yet</h3>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

function createTestId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `test-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export default App;
