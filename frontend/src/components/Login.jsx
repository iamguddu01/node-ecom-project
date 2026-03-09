import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from 'react-router-dom'
const Login = () => {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    useEffect(()=>{
        const auth = localStorage.getItem('user');
        if(auth){
            navigate("/")
        }
    })
    const handleLogin = async () => {
        let result = await fetch('http://localhost:4000/login', {
            method:'post',
            body:JSON.stringify({email, password}),
            headers:{
                'Content-Type':'application/json'
            }
        });
        result = await result.json()
        console.warn(result);
        if(result.auth){
            localStorage.setItem('user', JSON.stringify(result.user))
            localStorage.setItem('token', JSON.stringify(result.auth))
            navigate("/")
        }else{
            alert("Please enter correct details")
        }

    }
   return(
    <div className="login">
        <h1>Login Page</h1>
        <input type="email" name="email" placeholder="Enter Email" className="inputbox" onChange={(e)=>setEmail(e.target.value)} value={email}/>
        <input type="password" placeholder="Enter Password" name="password" className="inputbox" onChange={(e)=>setPassword(e.target.value)} value={password}/>
        <button onClick={handleLogin}>Login</button>
    </div>
   )
}
export default Login