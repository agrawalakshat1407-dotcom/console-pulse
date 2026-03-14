
const express = require("express");
const cors = require("cors");
const fs = require("fs")
const app = express();

app.use(express.json());

app.use((req, res, next) => {
res.header("Access-Control-Allow-Origin", "*");
res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
next();
});
const PORT = 5000;

let tasks = []

if(fs.existsSync("tasks.json")){
tasks = JSON.parse(fs.readFileSync("tasks.json","utf8"))
}

const logs = [];
const users = [
{
username: "AkA",
password: "1234",
role: "admin"
}
]

app.get("/", (req, res) => {
  res.send("CONSOLE Pulse backend is running");
});
app.get("/hello", (req, res) => {
  res.send("Hello AkA, your API is working!");
});
app.post("/tasks", (req, res) => {
  const newTask = {
    id: tasks.length + 1,
    title: req.body.task,
    status: "To Do"
  };

  tasks.push(newTask);
  fs.writeFileSync("tasks.json", JSON.stringify(tasks,null,2))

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
  fs.writeFileSync("tasks.json", JSON.stringify(tasks,null,2))

logs.push(`Task ${task.id} moved to ${newStatus} at ${new Date().toLocaleString()}`);

  res.json(task);
});
app.delete("/tasks/:id", (req, res) => {

const taskId = parseInt(req.params.id)


const index = tasks.findIndex(t => t.id === taskId)

if(index === -1){
return res.status(404).send("Task not found")
}

tasks.splice(index,1)
fs.writeFileSync("tasks.json", JSON.stringify(tasks,null,2))
logs.push(`Task ${taskId} deleted at ${new Date().toLocaleString()}`)

res.json({message:"Task deleted"})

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