import { useState } from "react";

function LoginEx() {
    const[username,setUsername]=useState()
    const[password,setPassword]=useState()
    const[isvalid,setisvalid]=useState(false)
    const[Msg,setMsg]=useState("")

  
    const isValid=(e)=>{
       

        if(username==="admin" && password==="password123")
        {
            setisvalid(true)
            setMsg("Login Susccessfully..!")
        }
        else
        {   setMsg("invalid username or password")
            setisvalid(false)
        }

    };
    return(
        <div>
        <h1>Login Page</h1>
        Username:<input type="text" value={username}
        onChange={(e)=>setUsername(e.target.value)}/>
        <br></br>
        <br></br>
        password:<input type="text" value={password}
        onChange={(e)=>setPassword(e.target.value)}/>
        <br></br>
        <br></br>
        <button type="submit" onClick={isValid}>Login</button>
        <h1>{Msg}</h1>
        
        </div>
    )
}

export default LoginEx;