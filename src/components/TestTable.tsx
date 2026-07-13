import type { TestCase } from "../types";
import { formatDateTime } from "../utils/date";
import StatusBadge from "./StatusBadge";

type TestTableProps = {
  tests: TestCase[];
  onDeleteTest: (testId: string) => void;
  onEditTest: (testId: string) => void;
};

function TestTable({ onDeleteTest, onEditTest, tests }: TestTableProps) {
  return (
    <div className="table-scroll" role="region" aria-label="Tests table">
      <table className="tests-table">
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Status</th>
            <th scope="col">Last modified</th>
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
                    className="text-button"
                    onClick={() => onEditTest(test.id)}
                    type="button"
                  >
                    Edit
                  </button>
                  <button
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

export default TestTable;
