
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

  // Fetch tasks from the database when the page loads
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
      setTasks((prevTasks) => [...prevTasks, response.data]);
      setError("");
    } catch (error) {
      console.error("Error adding task:", error);
      setError("Could not add task. Please try again.");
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

  // Change task status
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

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === "all") return true;
    return task.status === filter;
  });

  return (
    <div className="app">
      <h1>My Task Manager</h1>

      <p className="subtitle">
        Organize your work, one task at a time.
      </p>

      {error && <p className="error">{error}</p>}

      {loading ? (
        <p>Loading tasks...</p>
      ) : (
        <>
          <TaskForm onAddTask={addTask} />

          <FilterBar
            filter={filter}
            setFilter={setFilter}
          />

          <TaskList
            tasks={filteredTasks}
            onDeleteTask={deleteTask}
            onToggleTask={toggleTask}
          />
        </>
      )}
    </div>
  );
}

export default App;
