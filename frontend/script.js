async function login(){

const username = document.getElementById("username").value;
const password = document.getElementById("password").value;

const response = await fetch("http://localhost:5000/login",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
username:username,
password:password
})
});

const data = await response.json();

if(data.message === "Login successful"){
    window.location.href = "dashboard.html";
}
else{
    alert(data.message);
}

}
async function createTask(){

const title = document.getElementById("taskTitle").value;

const response = await fetch("http://localhost:5000/tasks",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
title:title
})
});

const data = await response.json();

alert("Task created");

loadTasks();

}
async function loadTasks(){

const response = await fetch("http://localhost:5000/tasks");

const tasks = await response.json();

const list = document.getElementById("taskList");

list.innerHTML = "";

tasks.forEach(task => {

const li = document.createElement("li");

li.innerHTML = `
${task.title} (${task.status})
<button onclick="updateTaskStatus(${task.id}, 'In Progress')">Start</button>
<button onclick="updateTaskStatus(${task.id}, 'Done')">Complete</button>
`;

list.appendChild(li);

});

}
async function updateTaskStatus(id, status){

await fetch("http://localhost:5000/tasks/" + id, {
method:"PUT",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
status:status
})
});

loadTasks();

}
window.onload = loadTasks;