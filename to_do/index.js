import express from "express";
import { 
  getTasks, 
  addTask, 
  updateTask, 
  deleteTask 
} from "./task.js";

const app = express();
app.use(express.json());

// GET /tasks
app.get("/tasks", (req, res) => {
  res.json(getTasks());
});

// POST /tasks
app.post("/tasks", (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }

  const newTask = addTask(title);
  res.status(201).json(newTask);
});

// PUT /tasks/:id
app.put("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const updated = updateTask(id, req.body);

  if (!updated) {
    return res.status(404).json({ error: "Task not found" });
  }

  res.json(updated);
});

// DELETE /tasks/:id
app.delete("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const deleted = deleteTask(id);

  if (!deleted) {
    return res.status(404).json({ error: "Task not found" });
  }

  res.json({ message: "Task deleted" });
});

// Start server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
