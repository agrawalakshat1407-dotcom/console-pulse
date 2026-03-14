import { useState } from "react"

function Login({setPage}){

const [username,setUsername] = useState("")
const [password,setPassword] = useState("")

const login = async () => {

const res = await fetch("http://localhost:5000/login",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
username:username,
password:password
})
})

const data = await res.json()

if(data.message === "Login successful"){
setPage("dashboard")
}else{
alert("Invalid credentials")
}

}

return(

<div>

<h1>Console Pulse Login</h1>

<input
placeholder="Username"
value={username}
onChange={(e)=>setUsername(e.target.value)}
/>

<br/><br/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<br/><br/>

<button onClick={login}>Login</button>

</div>

)

}

export default Login