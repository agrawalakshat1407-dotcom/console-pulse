import { useState } from "react"
import Login from "./components/Login.jsx"
import Dash from "./components/Dash.jsx"

function App(){

const [page,setPage] = useState("login")

return(

<div>

{page === "login" && <Login setPage={setPage}/>}

{page === "dashboard" && <Dash/>}

</div>

)

}

export default App