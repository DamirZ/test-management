import { useEffect, useMemo, useState } from "react";
import TestForm, { type TestFormValues } from "./components/TestForm";
import TestTable from "./components/TestTable";
import TestToolbar from "./components/TestToolbar";
import { STATUS_LABELS, TEST_STATUSES } from "./constants";
import { loadTests, saveTests } from "./storage";
import type { TestCase, TestStatus } from "./types";
import { filterTests, type StatusFilter } from "./utils/filtering";
import { sortTests, type SortConfig, type SortField } from "./utils/sorting";

function App() {
  const [tests, setTests] = useState(loadTests);
  const [editingTestId, setEditingTestId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [sortConfig, setSortConfig] = useState<SortConfig>({
    field: "lastModified",
    direction: "desc",
  });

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

  const visibleTests = useMemo(() => {
    const filteredTests = filterTests(tests, searchQuery, statusFilter);
    return sortTests(filteredTests, sortConfig);
  }, [searchQuery, sortConfig, statusFilter, tests]);

  const hasActiveFilters = searchQuery.trim().length > 0 || statusFilter !== "all";
  const testCountLabel = `${tests.length} ${tests.length === 1 ? "test" : "tests"}`;
  const visibleCountLabel = `${visibleTests.length} visible of ${testCountLabel}`;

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

  function handleClearFilters() {
    setSearchQuery("");
    setStatusFilter("all");
  }

  function handleSortChange(field: SortField) {
    setSortConfig((currentSort) => {
      if (currentSort.field === field) {
        return {
          field,
          direction: currentSort.direction === "asc" ? "desc" : "asc",
        };
      }

      return {
        field,
        direction: field === "lastModified" ? "desc" : "asc",
      };
    });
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
              <p aria-live="polite">
                {tests.length > 0 ? visibleCountLabel : `${testCountLabel} saved`}
              </p>
            </div>
          </div>

          {tests.length > 0 ? (
            <>
              <TestToolbar
                hasActiveFilters={hasActiveFilters}
                onClearFilters={handleClearFilters}
                onSearchChange={setSearchQuery}
                onStatusFilterChange={setStatusFilter}
                searchQuery={searchQuery}
                statusFilter={statusFilter}
              />
              <div className="status-overview" aria-label="Test status overview">
                {TEST_STATUSES.map((status) => (
                  <div className="status-card" key={status}>
                    <span>{STATUS_LABELS[status]}</span>
                    <strong>{statusCounts[status]}</strong>
                  </div>
                ))}
              </div>
              {visibleTests.length > 0 ? (
                <TestTable
                  onDeleteTest={handleDeleteTest}
                  onEditTest={setEditingTestId}
                  onSortChange={handleSortChange}
                  sortConfig={sortConfig}
                  tests={visibleTests}
                />
              ) : (
                <div className="empty-state">
                  <h3>No matching tests</h3>
                  <p>Nothing matches the current search and status filter.</p>
                  <button
                    className="secondary-button"
                    onClick={handleClearFilters}
                    type="button"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="empty-state">
              <h3>No tests yet</h3>
              <p>New tests will appear here after they are added.</p>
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
