function TaskItem({ task, onDeleteTask, onToggleTask }) {
  return (
    <div className="task-item">
      <div>
        <h3
          className={
            task.status === "completed" ? "completed" : ""
          }
        >
          {task.title}
        </h3>

        <p>{task.description}</p>

        <span className="status">
          {task.status}
        </span>
      </div>

      <div className="task-actions">
        <button onClick={() => onToggleTask(task.id)}>
          {task.status === "pending" ? "Complete" : "Undo"}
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