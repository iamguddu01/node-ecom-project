import React, { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom'
const SignUp = () => {
    const navigate = useNavigate();
    useEffect(() => {
        const auth = localStorage.getItem('user');
        if (auth) {
            navigate('/')
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const collectData = async () => {
        let result = await fetch("http://localhost:4000/register", {
            method: 'post',
            body: JSON.stringify({ name, email, password }),
            headers: {
                'Content-Type': 'application/json'
            },
        })
        result = await result.json()
        console.warn(result);
        localStorage.setItem('user', JSON.stringify(result.userData));
        localStorage.setItem('token', JSON.stringify(result.auth));
        navigate('/')
    }

    return (
        <div className="register">
            <h1>Register</h1>
            <input className="inputbox" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter Name" />
            <input className="inputbox" type="text" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter Email" />
            <input className="inputbox" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter Password" />
            <button onClick={collectData}>Sign Up</button>
        </div>
    )
}
export default SignUp