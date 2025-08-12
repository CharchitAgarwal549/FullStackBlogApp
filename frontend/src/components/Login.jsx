import React from 'react';
import { useState, useContext, useEffect } from 'react';
import { Link } from "react-router-dom";
import axios from "axios"
import { useNavigate } from 'react-router-dom';
import { toast } from "react-hot-toast";
import  { Context } from "../main.jsx"
const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const { isAuthorized, setIsAuthorized } = useContext(Context);
    useEffect(() => {
        if (isAuthorized) {
            navigate("/");
        }
    }, [isAuthorized, navigate])

    const handleLogIn = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:4000/api/v1/user/login", { email, password }, { withCredentials: true })
            toast.success(res.data.message);
            setIsAuthorized(true);
            navigate("/");
        } catch (err) {
            console.error(err);
            toast.error("Login failed! Try again");
        }
    }
    return (
        <div>
            <h1>Login</h1>
            <form onSubmit={handleLogIn}>
                <label>Email: </label>
                <input type="email" value={email} required onChange={(e) => setEmail(e.target.value)} />
                <label>Password: </label>
                <input type="password" value={password} required onChange={(e) => setPassword(e.target.value)} />
                <button type="submit">Login</button>
            </form>
            <span>New User?</span>
            <Link to="/register">Register here</Link>
        </div>
    )
}

export default Login
