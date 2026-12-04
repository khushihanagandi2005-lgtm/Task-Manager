
function TaskItem({ task, onDeleteTask, onToggleTask }) {
  return (
    <div className="task-card">
      <div className="task-card-content">

        <div className="task-card-heading">
          <h3
            className={
              task.status === "completed" ? "completed" : ""
            }
          >
            {task.title}
          </h3>

          <span
            className={`status-badge ${
              task.status === "completed"
                ? "status-completed"
                : "status-pending"
            }`}
          >
            {task.status}
          </span>
        </div>

        <p className="task-description">
          {task.description || "No description provided."}
        </p>

      </div>

      <div className="task-card-actions">
        <button
          className="complete-btn"
          onClick={() => onToggleTask(task.id)}
        >
          {task.status === "pending" ? "Mark complete" : "Undo"}
        </button>

        <button
          className="delete-btn"
          onClick={() => onDeleteTask(task.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
