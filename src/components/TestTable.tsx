import type { TestCase } from "../types";
import { formatDateTime } from "../utils/date";
import type { SortConfig, SortField } from "../utils/sorting";
import StatusBadge from "./StatusBadge";

type TestTableProps = {
  tests: TestCase[];
  onDeleteTest: (testId: string) => void;
  onEditTest: (testId: string) => void;
  onSortChange: (field: SortField) => void;
  sortConfig: SortConfig;
};

function TestTable({
  onDeleteTest,
  onEditTest,
  onSortChange,
  sortConfig,
  tests,
}: TestTableProps) {
  return (
    <div className="table-scroll" role="region" aria-label="Tests table">
      <table className="tests-table">
        <thead>
          <tr>
            <SortableHeader
              field="name"
              label="Name"
              onSortChange={onSortChange}
              sortConfig={sortConfig}
            />
            <SortableHeader
              field="status"
              label="Status"
              onSortChange={onSortChange}
              sortConfig={sortConfig}
            />
            <SortableHeader
              field="lastModified"
              label="Last modified"
              onSortChange={onSortChange}
              sortConfig={sortConfig}
            />
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tests.map((test) => (
            <tr key={test.id}>
              <td className="test-name">{test.name}</td>
              <td>
                <StatusBadge status={test.status} />
              </td>
              <td>
                <time dateTime={test.lastModified}>
                  {formatDateTime(test.lastModified)}
                </time>
              </td>
              <td>
                <div className="table-actions">
                  <button
                    aria-label={`Edit ${test.name}`}
                    className="text-button"
                    onClick={() => onEditTest(test.id)}
                    type="button"
                  >
                    Edit
                  </button>
                  <button
                    aria-label={`Delete ${test.name}`}
                    className="danger-button"
                    onClick={() => onDeleteTest(test.id)}
                    type="button"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

type SortableHeaderProps = {
  field: SortField;
  label: string;
  onSortChange: (field: SortField) => void;
  sortConfig: SortConfig;
};

function SortableHeader({
  field,
  label,
  onSortChange,
  sortConfig,
}: SortableHeaderProps) {
  const isActive = sortConfig.field === field;
  const directionLabel = sortConfig.direction === "asc" ? "Asc" : "Desc";
  const nextDirection =
    isActive && sortConfig.direction === "asc" ? "descending" : "ascending";

  return (
    <th aria-sort={getAriaSort(field, sortConfig)} scope="col">
      <button
        aria-label={`Sort by ${label} ${nextDirection}`}
        className={`sort-button${isActive ? " sort-button-active" : ""}`}
        onClick={() => onSortChange(field)}
        type="button"
      >
        <span>{label}</span>
        <span className="sort-marker" aria-hidden="true">
          {isActive ? directionLabel : ""}
        </span>
      </button>
    </th>
  );
}

function getAriaSort(field: SortField, sortConfig: SortConfig) {
  if (sortConfig.field !== field) {
    return "none";
  }

  return sortConfig.direction === "asc" ? "ascending" : "descending";
}

export default TestTable;
