
import pool from "./db.js";
import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// GET all tasks
app.get("/api/tasks", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM tasks ORDER BY id ASC"
    );
    res.json(result.rows);
  } catch (error) {
    console.error("GET tasks error:", error.message);
    res.status(500).json({ message: "Failed to fetch tasks" });
  }
});

// GET one task
app.get("/api/tasks/:id", async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "Invalid task ID" });
  }

  try {
    const result = await pool.query(
      "SELECT * FROM tasks WHERE id = $1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("GET task error:", error.message);
    res.status(500).json({ message: "Failed to fetch task" });
  }
});

// POST - Create a task
app.post("/api/tasks", async (req, res) => {
  const { title, description } = req.body;

  // Validate title
  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({
      message: "Task title is required",
    });
  }

  if (title.trim().length > 255) {
    return res.status(400).json({
      message: "Title cannot exceed 255 characters",
    });
  }

  // Validate description
  if (description !== undefined &&
      typeof description !== "string") {
    return res.status(400).json({
      message: "Invalid description",
    });
  }


  if (description && description.trim().length > 2000) {
    return res.status(400).json({
      message: "Description cannot exceed 2000 characters",
    });
  }

  try {
    const result = await pool.query(
      `INSERT INTO tasks (title, description, status)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [title.trim(), description?.trim() || "", "pending"]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("POST task error:", error.message);

    res.status(500).json({
      message: "Failed to create task",
    });
  }
});
// PUT - Update a task
app.put("/api/tasks/:id", async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "Invalid task ID" });
  }

  const { title, description, status } = req.body;

  if (
    title !== undefined &&
    (typeof title !== "string" || !title.trim())
  ) {
    return res.status(400).json({ message: "Title cannot be empty" });
  }

  if (
    description !== undefined &&
    typeof description !== "string"
  ) {
    return res.status(400).json({ message: "Invalid description" });
  }
  if (title !== undefined && title.trim().length > 255) {
  return res.status(400).json({
    message: "Title cannot exceed 255 characters",
  });
}

if (description !== undefined && description.trim().length > 2000) {
  return res.status(400).json({
    message: "Description cannot exceed 2000 characters",
  });
}

  if (
    status !== undefined &&
    !["pending", "completed"].includes(status)
  ) {
    return res.status(400).json({ message: "Invalid status" });
  }

  try {
    const existing = await pool.query(
      "SELECT * FROM tasks WHERE id = $1",
      [id]
    );

    if (existing.rows.length === 0) {
      return res.status(404).json({ message: "Task not found" });
    }

    const oldTask = existing.rows[0];

    const updatedTitle = title !== undefined
      ? title.trim()
      : oldTask.title;

    const updatedDescription = description !== undefined
      ? description.trim()
      : oldTask.description;

    const updatedStatus = status !== undefined
      ? status
      : oldTask.status;

    const result = await pool.query(
      `UPDATE tasks
       SET title = $1,
           description = $2,
           status = $3,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $4
       RETURNING *`,
      [updatedTitle, updatedDescription, updatedStatus, id]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error("PUT task error:", error.message);
    res.status(500).json({ message: "Failed to update task" });
  }
});

// DELETE a task
app.delete("/api/tasks/:id", async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "Invalid task ID" });
  }

  try {
    const result = await pool.query(
      "DELETE FROM tasks WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({
      message: "Task deleted successfully",
      task: result.rows[0],
    });
  } catch (error) {
    console.error("DELETE task error:", error.message);
    res.status(500).json({ message: "Failed to delete task" });
  }
});

// PostgreSQL connection test
app.get("/api/db-test", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json({
      message: "PostgreSQL connected successfully!",
      time: result.rows[0].now,
    });
  } catch (error) {
    console.error("Database connection error:", error.message);
    res.status(500).json({
      message: "Database connection failed",
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
