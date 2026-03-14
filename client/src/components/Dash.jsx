import { useState, useEffect } from "react"

function Dash(){

const [tasks,setTasks] = useState([])
const [task,setTask] = useState("")
const [logs,setLogs] = useState([])

const totalTasks = tasks.length
const completedTasks = tasks.filter(t => t.status === "Done").length
const todoTasks = tasks.filter(t => t.status === "To Do").length
const progressTasks = tasks.filter(t => t.status === "In Progress").length
const progress = totalTasks ? (completedTasks / totalTasks) * 100 : 0

const loadLogs = async () => {

const res = await fetch("http://localhost:5000/logs")

const data = await res.json()

setLogs(data)

}
const loadTasks = async () => {

const res = await fetch("http://localhost:5000/tasks")
const data = await res.json()

setTasks(data)

}

useEffect(()=>{
loadTasks()
loadLogs()
},[])

const updateStatus = async (id,status) => {
    

await fetch(`http://localhost:5000/tasks/${id}`,{
method:"PUT",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
status:status
})
})

loadTasks()
loadLogs()

}
const addTask = async () => {

await fetch("http://localhost:5000/tasks",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
task:task
})
})

setTask("")
loadTasks()
loadLogs()

}
const deleteTask = async (id) => {

const confirmDelete = window.confirm("Delete this task?")

if(!confirmDelete) return

await fetch(`http://localhost:5000/tasks/${id}`,{
method:"DELETE"
})

loadTasks() 
loadLogs()

}

return (
<div style={{padding:"30px"}}>

<h1 style={{color:"#1976d2"}}>Console Pulse Dashboard</h1>
<div style={{
display:"flex",
gap:"20px",
marginBottom:"25px"
}}>

<div style={{
background:"#e3f2fd",
padding:"20px",
borderRadius:"10px",
width:"150px",
textAlign:"center"
}}>
<h3>Total</h3>
<h2>{totalTasks}</h2>
</div>

<div style={{
background:"#fff3cd",
padding:"20px",
borderRadius:"10px",
width:"150px",
textAlign:"center"
}}>
<h3>In Progress</h3>
<h2>{progressTasks}</h2>
</div>

<div style={{
background:"#d4edda",
padding:"20px",
borderRadius:"10px",
width:"150px",
textAlign:"center"
}}>
<h3>Completed</h3>
<h2>{completedTasks}</h2>
</div>

</div>
<div style={{marginBottom:"20px"}}>

<input
placeholder="New Task"
value={task}
onChange={(e)=>setTask(e.target.value)}
style={{padding:"10px",width:"250px",marginRight:"10px"}}
/>

<button onClick={addTask} style={{
padding:"10px 20px",
background:"#1976d2",
color:"white",
border:"none",
borderRadius:"5px"
}}>
Add Task
</button>

</div>

<div style={{marginBottom:"20px"}}>

<h3>Project Progress: {progress.toFixed(0)}%</h3>

<div style={{
width:"80%",
height:"20px",
background:"#ddd",
borderRadius:"10px",
overflow:"hidden"
}}>

<div style={{
width:`${progress}%`,
height:"100%",
background:"#4caf50",
transition:"0.3s"
}}></div>

</div>

</div>

<table border="1" cellPadding="10" style={{width:"80%",borderCollapse:"collapse"}}>

<thead style={{background:"#1976d2",color:"white"}}>
<tr>
<th>Task</th>
<th>Status</th>
<th>Actions</th>
</tr>
</thead>

<tbody>

{tasks.map((t)=>(
<tr key={t.id}>

<td>{t.title}</td>

<td>
<span style={{
padding:"5px 10px",
borderRadius:"6px",
color:"white",
background:
t.status==="Done"
? "#4caf50"
: t.status==="In Progress"
? "#ff9800"
: "#2196f3"
}}>
{t.status}
</span>
</td>

<td>

{t.status === "To Do" && (
<button
onClick={()=>updateStatus(t.id,"In Progress")}
style={{
background:"#d32f2f",
color:"white",
border:"none",
padding:"6px 12px",
borderRadius:"5px"
}}
>
Start
</button>
)}

{t.status === "In Progress" && (
<button
onClick={()=>updateStatus(t.id,"Done")}
style={{
background:"#4caf50",
color:"white",
border:"none",
padding:"6px 12px",
borderRadius:"5px"
}}
>
Complete
</button>
)}

{t.status === "Done" && (
<span style={{
color:"#4caf50",
fontWeight:"bold"
}}>
✔ Completed
</span>
)}
<button
onClick={()=>deleteTask(t.id)}
style={{
background:"#616161",
color:"white",
border:"none",
padding:"6px 12px",
borderRadius:"5px",
marginLeft:"10px"
}}
>
Delete
</button>

</td>

</tr>
))}

</tbody>

</table>
<div style={{marginTop:"40px"}}>

<h2>Activity Logs</h2>

<ul style={{
background:"#f4f4f4",
padding:"15px",
borderRadius:"8px"
}}>

{logs.map((log,i)=>(
<li key={i} style={{marginBottom:"5px"}}>
{log}
</li>
))}

</ul>

</div>

</div>


)

}

export default Dash