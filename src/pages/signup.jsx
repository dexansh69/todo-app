import { useState } from "react"
import { Link } from "react-router"
import axios from "axios"
export function Signup() {
    const [username, setUsename] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    async function checkExists({username,email,password}) {
    try {
        const result = await axios.post("http://localhost:3000/users/signup", {
            username,
            email,
            password
        });
       
        console.log(result.status);
        
    } catch (error) {
        console.log(error.message)

    }
 setUsename("");
 setEmail("");
 setPassword("");



}
   
    return (<>
        <input placeholder="username" onChange={e => { setUsename(e.target.value) }} ></input>
        <br></br>
        <input placeholder="email" onChange={e => { setEmail(e.target.value) }}></input>
        <br></br>
  <input  type="password" placeholder="password" onChange={e => { setPassword(e.target.value) }}></input>
        <br></br>
        <button onClick={()=>{checkExists({username,email,password})}}>signup</button>
        <Link to="/">login</Link>

    </>)
}
