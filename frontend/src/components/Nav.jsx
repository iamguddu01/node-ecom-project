import React, { useEffect } from "react";
import { Link, useNavigate } from 'react-router-dom'
const Nav = () => {
    const auth = localStorage.getItem('user')
    let parsedUser;
    try {
        parsedUser = auth ? JSON.parse(auth) : null;
    // eslint-disable-next-line no-unused-vars
    } catch (e) {
        parsedUser = null;
        localStorage.clear();
    }
    const navigate = useNavigate()
    useEffect(() => {
        const auth = localStorage.getItem('user');
        if (auth) {
            const parsedAuth = JSON.parse(auth);
            if (parsedAuth.userData && parsedAuth.auth) {
                localStorage.setItem('user', JSON.stringify(parsedAuth.userData));
                localStorage.setItem('token', JSON.stringify(parsedAuth.auth));
                window.location.reload();
            }
        }
    }, [])
    const logout = () => {
        localStorage.clear()
        navigate('/signup')
    }
    return (
        <div>
            {auth ? <ul className="nav-ul">
                <li><Link to="/ ">Products</Link></li>
                <li><Link to="/add">Add Product</Link></li>
                <li><Link to="/profile">Profile</Link></li>
                <li><Link to="/signup" onClick={logout} >Logout ({parsedUser ? parsedUser.name : ''})</Link></li>
            </ul>
                :
                <ul className="nav-ul nav-right">
                    <li><Link to='/signup'>Sign Up</Link></li>
                    <li><Link to='/login'>Login</Link></li>
                </ul>}
        </div>
    )
}
export default Nav