import axios from "axios";
import { useState } from "react";
import { Link, Navigate } from "react-router";
import { useNavigate } from "react-router";

export function HomePage() {
    const [username,setUsername]= useState("")
    const [password,setPassword]=useState("")
    const navigate = useNavigate();
    async function Checklogin({ username, password }) {
        
        try {
            const response = await axios.post("http://localhost:3000/users/login",{
                username,
                password
            })
            console.log(response);
            navigate("/dashboard")
            



        } catch (error) {
            console.log(error.message)
        }
        setUsername("");
        setPassword("");
        


    }
    return (<div>
        <input placeholder="username" value={username} onChange={(e)=>{setUsername(e.target.value)}}></input>
        <br></br>
        <input placeholder="password" value={password} onChange={(e)=>{setPassword(e.target.value)}}></input>
        <br></br>
        <button  onClick={()=>{Checklogin({username,password})}}>login</button>
        <span >
           
            <Link to="/signup">to signup</Link>
        </span>

    </div>)
}