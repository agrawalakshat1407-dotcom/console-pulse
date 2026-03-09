const express = require("express");
const cors = require("cors");

const app = express();

app.use(express.json());

app.use((req, res, next) => {
res.header("Access-Control-Allow-Origin", "*");
res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
next();
});
const PORT = 5000;

const tasks = [];

const logs = [];
const users = [];

app.get("/", (req, res) => {
  res.send("CONSOLE Pulse backend is running");
});
app.get("/hello", (req, res) => {
  res.send("Hello AkA, your API is working!");
});
app.post("/tasks", (req, res) => {
  const newTask = {
    id: tasks.length + 1,
    title: req.body.title,
    status: "To Do"
  };

  tasks.push(newTask);

  logs.push(`Task ${newTask.id} created at ${new Date().toLocaleString()}`);

  res.json({message:"Task Created"});
});


app.get("/tasks", (req, res) => {
  res.json(tasks);
});
app.put("/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id);
  const newStatus = req.body.status;

  const task = tasks.find(t => t.id === taskId);

  if (!task) {
    return res.status(404).send("Task not found");
  }

  task.status = newStatus;

logs.push(`Task ${task.id} moved to ${newStatus} at ${new Date().toLocaleString()}`);

  res.json(task);
});
app.get("/logs", (req, res) => {
  res.json(logs);
});
app.post("/register", (req, res) => {
  const newUser = {
    id: users.length + 1,
    username: req.body.username,
    password: req.body.password,
    role: req.body.role
  };

  users.push(newUser);

  res.json(newUser);
});
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    u => u.username === username && u.password === password
  );

  if (!user) {
    return res.status(401).send("Invalid credentials");
  }

  res.json({
    message: "Login successful",
    role: user.role
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});