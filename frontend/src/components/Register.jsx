import React, { useEffect } from 'react';
import { useState, useContext } from 'react';
import { Link } from "react-router-dom";
import axios from "axios"
import { useNavigate } from 'react-router-dom';
import { toast } from "react-hot-toast";
import { Context } from "../main.jsx";
const Register = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const { isAuthorized, setIsAuthorized } = useContext(Context);
    useEffect(() => {
        if (isAuthorized) {
            navigate("/");
        }
    }, [isAuthorized, navigate])
    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:4000/api/v1/user/register", { name, email, password }, { withCredentials: true })
            toast.success(res.data.message);
            setIsAuthorized(true);
            navigate("/");
        } catch (err) {
            console.error(err);
            toast.error("Registration failed! Try again");
        }
    }
    return (
        <div>
            <h1>Register</h1>
            <form onSubmit={handleRegister}>
                <label>Name: </label>
                <input type="text" value={name} required onChange={(e) => setName(e.target.value)} />
                <label>Email: </label>
                <input type="email" value={email} required onChange={(e) => setEmail(e.target.value)} />
                <label>Password: </label>
                <input type="password" value={password} required onChange={(e) => setPassword(e.target.value)} />
                <button type="submit">Sign Up</button>
            </form>
            <span>Already have an account?</span>
            <Link to="/login">Login</Link>
        </div>
    )
}

export default Register;
