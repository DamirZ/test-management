import { useEffect, useMemo, useState } from "react";
import TestTable from "./components/TestTable";
import { STATUS_LABELS, TEST_STATUSES } from "./constants";
import { loadTests, saveTests } from "./storage";
import type { TestStatus } from "./types";

function App() {
  const [tests] = useState(loadTests);

  useEffect(() => {
    saveTests(tests);
  }, [tests]);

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
              <TestTable tests={tests} />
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

export default App;
