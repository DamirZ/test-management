import { STATUS_LABELS } from "../constants";
import type { TestStatus } from "../types";

type StatusBadgeProps = {
  status: TestStatus;
};

function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={`status-badge status-badge-${status}`}>
      {STATUS_LABELS[status]}
    </span>
  );
}

export default StatusBadge;
