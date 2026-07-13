import { FormEvent, useEffect, useState } from "react";
import { STATUS_LABELS, TEST_STATUSES } from "../constants";
import type { TestCase, TestStatus } from "../types";

export type TestFormValues = {
  name: string;
  status: TestStatus;
};

type TestFormProps = {
  editingTest: TestCase | null;
  onCancelEdit: () => void;
  onSubmit: (values: TestFormValues) => void;
};

function TestForm({ editingTest, onCancelEdit, onSubmit }: TestFormProps) {
  const [name, setName] = useState("");
  const [status, setStatus] = useState<TestStatus>("waiting");
  const [error, setError] = useState("");

  const isEditing = editingTest !== null;

  useEffect(() => {
    setName(editingTest?.name ?? "");
    setStatus(editingTest?.status ?? "waiting");
    setError("");
  }, [editingTest]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim();

    if (trimmedName.length === 0) {
      setError("Enter a test name.");
      return;
    }

    onSubmit({
      name: trimmedName,
      status,
    });

    if (!isEditing) {
      setName("");
      setStatus("waiting");
    }

    setError("");
  }

  return (
    <section className="form-section" aria-labelledby="test-form-heading">
      <div className="section-heading">
        <div>
          <h2 id="test-form-heading">{isEditing ? "Edit test" : "Add test"}</h2>
          <p>
            {isEditing
              ? "Update the selected test case."
              : "Create a test case for the team list."}
          </p>
        </div>
      </div>

      <form className="test-form" onSubmit={handleSubmit}>
        <div className="field-group">
          <label htmlFor="test-name">Name</label>
          <input
            id="test-name"
            name="name"
            onChange={(event) => setName(event.target.value)}
            placeholder="Example: Checkout applies discount code"
            type="text"
            value={name}
          />
        </div>

        <div className="field-group">
          <label htmlFor="test-status">Status</label>
          <select
            id="test-status"
            name="status"
            onChange={(event) => setStatus(event.target.value as TestStatus)}
            value={status}
          >
            {TEST_STATUSES.map((testStatus) => (
              <option key={testStatus} value={testStatus}>
                {STATUS_LABELS[testStatus]}
              </option>
            ))}
          </select>
        </div>

        <div className="form-actions">
          <button className="primary-button" type="submit">
            {isEditing ? "Save changes" : "Add test"}
          </button>
          {isEditing ? (
            <button className="secondary-button" onClick={onCancelEdit} type="button">
              Cancel
            </button>
          ) : null}
        </div>

        {error ? (
          <p className="form-error" role="alert">
            {error}
          </p>
        ) : null}
      </form>
    </section>
  );
}

export default TestForm;
