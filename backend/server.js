import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

let tasks = [
  { id: 1, task: "Sample Task 1" },
  { id: 2, task: "Sample Task 2" }
];

// GET /tasks - return all tasks
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// POST /tasks - add a new task
app.post("/tasks", (req, res) => {
  const { task } = req.body || {};

  if (!task || !task.trim()) {
    return res.status(400).json({ error: "Task is required" });
  }
  const newTask = { id: Date.now(), task: task.trim() };
  tasks.push(newTask);

  res.status(201).json(newTask);
});

// PUT /tasks/:id - update a task by id
app.put("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const { task } = req.body || {};
  console.log("PUT /tasks/" + id, { body: req.body });
  
  if (!task || !task.trim()) {
    return res.status(400).json({ error: "Task is required" });
  }
  
  const taskIndex = tasks.findIndex(t => t.id === id);
  if (taskIndex === -1) {
    return res.status(404).json({ error: "Task not found" });
  }
  tasks[taskIndex].task = task.trim();
  
  res.status(200).json(tasks[taskIndex]);
});

// DELETE /tasks/:id - delete by id
app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const before = tasks.length;

  tasks = tasks.filter(t => t.id !== id);
  if (tasks.length === before) {
    return res.status(404).json({ error: "Task not found" });
  }

  res.sendStatus(204);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
