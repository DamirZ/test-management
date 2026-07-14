import { STATUS_LABELS, TEST_STATUSES } from "../constants";
import type { StatusFilter } from "../utils/filtering";

type TestToolbarProps = {
  hasActiveFilters: boolean;
  searchQuery: string;
  statusFilter: StatusFilter;
  onClearFilters: () => void;
  onSearchChange: (value: string) => void;
  onStatusFilterChange: (value: StatusFilter) => void;
};

function TestToolbar({
  hasActiveFilters,
  onClearFilters,
  onSearchChange,
  onStatusFilterChange,
  searchQuery,
  statusFilter,
}: TestToolbarProps) {
  return (
    <div className="toolbar" aria-label="Test search and filtering">
      <div className="field-group">
        <label htmlFor="test-search">Search</label>
        <input
          id="test-search"
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search by name"
          type="search"
          value={searchQuery}
        />
      </div>

      <div className="field-group">
        <label htmlFor="status-filter">Status</label>
        <select
          id="status-filter"
          onChange={(event) =>
            onStatusFilterChange(event.target.value as StatusFilter)
          }
          value={statusFilter}
        >
          <option value="all">All statuses</option>
          {TEST_STATUSES.map((status) => (
            <option key={status} value={status}>
              {STATUS_LABELS[status]}
            </option>
          ))}
        </select>
      </div>

      <button
        className="secondary-button"
        disabled={!hasActiveFilters}
        onClick={onClearFilters}
        type="button"
      >
        Clear filters
      </button>
    </div>
  );
}

export default TestToolbar;
