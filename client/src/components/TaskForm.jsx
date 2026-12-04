
import { useState } from "react";

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();

    if (!trimmedTitle) {
      setError("Task title is required.");
      return;
    }

    if (trimmedTitle.length > 255) {
      setError("Title cannot exceed 255 characters.");
      return;
    }

    if (trimmedDescription.length > 2000) {
      setError("Description cannot exceed 2000 characters.");
      return;
    }

    setError("");
    setSubmitting(true);

    try {
      await onAddTask({
        title: trimmedTitle,
        description: trimmedDescription,
      });

      setTitle("");
      setDescription("");
    } catch (error) {
      setError("Unable to add task. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <div className="form-heading">
        <div>
          <h2>Create a new task</h2>
          <p>What's on your agenda today?</p>
        </div>
        <span className="form-icon">✦</span>
      </div>

      <div className="form-group">
        <label htmlFor="task-title">Task title</label>
        <input
          id="task-title"
          type="text"
          placeholder="e.g. Complete React project"
          value={title}
          maxLength={255}
          onChange={(e) => {
            setTitle(e.target.value);
            setError("");
          }}
        />
      </div>

      <div className="form-group">
        <label htmlFor="task-description">
          Description <span>(optional)</span>
        </label>
        <textarea
          id="task-description"
          placeholder="Add some details about your task..."
          value={description}
          maxLength={2000}
          onChange={(e) => {
            setDescription(e.target.value);
            setError("");
          }}
        />
      </div>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="add-task-btn"
        disabled={submitting}
      >
        {submitting ? "Adding task..." : "+ Add New Task"}
      </button>
    </form>
  );
}

export default TaskForm;
