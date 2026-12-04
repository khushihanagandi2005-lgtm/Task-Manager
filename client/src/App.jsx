
import { useState, useEffect } from "react";

import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FilterBar from "./components/FilterBar";

import {
  getTasks,
  addTask as createTask,
  updateTask,
  deleteTask as removeTask,
} from "./services/api";

import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch tasks from PostgreSQL
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await getTasks();
        setTasks(response.data);
      } catch (error) {
        console.error("Error fetching tasks:", error);
        setError("Could not load tasks. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  // Add a task
  const addTask = async (newTask) => {
    try {
      const response = await createTask(newTask);

      setTasks((prevTasks) => [
        ...prevTasks,
        response.data,
      ]);

      setError("");
    } catch (error) {
      console.error("Error adding task:", error);
      setError("Could not add task. Please try again.");
      throw error;
    }
  };

  // Delete a task
  const deleteTask = async (id) => {
    try {
      await removeTask(id);

      setTasks((prevTasks) =>
        prevTasks.filter((task) => task.id !== id)
      );

      setError("");
    } catch (error) {
      console.error("Error deleting task:", error);
      setError("Could not delete task. Please try again.");
    }
  };

  // Toggle task status
  const toggleTask = async (id) => {
    const task = tasks.find((task) => task.id === id);

    if (!task) return;

    const newStatus =
      task.status === "pending" ? "completed" : "pending";

    try {
      const response = await updateTask(id, {
        status: newStatus,
      });

      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === id ? response.data : task
        )
      );

      setError("");
    } catch (error) {
      console.error("Error updating task:", error);
      setError("Could not update task. Please try again.");
    }
  };

  // Dashboard statistics
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "pending"
  ).length;

  const progress =
    totalTasks === 0
      ? 0
      : Math.round((completedTasks / totalTasks) * 100);

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === "all") return true;
    return task.status === filter;
  });

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="dashboard-layout">

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">✦</div>
          <div>
            <h2>TaskFlow</h2>
            <span>Productivity space</span>
          </div>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-label">MENU</p>

          <nav className="sidebar-nav">
            <a href="#dashboard" className="nav-link active">
              <span>▦</span>
              Dashboard
            </a>

            <a href="#tasks" className="nav-link">
              <span>☷</span>
              My Tasks
            </a>

            <a href="#progress" className="nav-link">
              <span>◔</span>
              Progress
            </a>
          </nav>
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-tip">
            <span className="tip-icon">✧</span>
            <h3>Stay focused!</h3>
            <p>Small steps every day lead to big results.</p>
          </div>

          <p className="sidebar-footer">
            Made with care ♡
          </p>
        </div>
      </aside>

      {/* Main dashboard */}
      <main className="main-content" id="dashboard">

        {/* Header */}
        <header className="dashboard-header">
          <div>
            <p className="date-label">{today}</p>
            <h1>Welcome back!</h1>
            <p className="header-subtitle">
              Let's make today productive.
            </p>
          </div>

          <div className="profile-avatar">T</div>
        </header>

        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}

        {/* Statistics */}
        <section className="stats-grid">

          <div className="stat-card total-card">
            <div className="stat-icon">▦</div>
            <p>Total Tasks</p>
            <h2>{totalTasks}</h2>
            <span>All your tasks</span>
          </div>

          <div className="stat-card pending-card">
            <div className="stat-icon">◷</div>
            <p>Pending Tasks</p>
            <h2>{pendingTasks}</h2>
            <span>Waiting to be done</span>
          </div>

          <div className="stat-card completed-card">
            <div className="stat-icon">✓</div>
            <p>Completed Tasks</p>
            <h2>{completedTasks}</h2>
            <span>Great work!</span>
          </div>

        </section>

        {/* Progress */}
        <section className="progress-section" id="progress">
          <div className="section-heading">
            <div>
              <h2>Your Progress</h2>
              <p>Keep moving towards your goals.</p>
            </div>

            <span className="progress-percentage">
              {progress}%
            </span>
          </div>

          <div
            className="progress-track"
            role="progressbar"
            aria-label="Task completion progress"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className="progress-caption">
            {completedTasks} of {totalTasks} tasks completed
          </p>
        </section>

        {/* Task area */}
        <section className="tasks-section" id="tasks">

          <div className="section-heading">
            <div>
              <h2>My Tasks</h2>
              <p>Organize your day, one task at a time.</p>
            </div>

            <span className="task-count">
              {totalTasks} tasks
            </span>
          </div>

          {loading ? (
            <p className="loading-message">
              Loading your tasks...
            </p>
          ) : (
            <>
              <div className="task-form-wrapper">
                <TaskForm onAddTask={addTask} />
              </div>

              <div className="task-toolbar">
                <h3>Task List</h3>

                <FilterBar
                  filter={filter}
                  setFilter={setFilter}
                />
              </div>

              <TaskList
                tasks={filteredTasks}
                onDeleteTask={deleteTask}
                onToggleTask={toggleTask}
              />
            </>
          )}

        </section>

        <footer className="dashboard-footer">
          Your personal space for getting things done. ♡
        </footer>

      </main>
    </div>
  );
}

export default App;
