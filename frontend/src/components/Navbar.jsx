import React, {useContext} from "react";
import {Link} from "react-router-dom"
import {toast} from "react-hot-toast";
import { Context } from "../main.jsx";
import axios from "axios";
const Navbar = () => {
    const { setUser, isAuthorized, setIsAuthorized } =useContext(Context);
    const handleLogout = async () => {
        try {
            const res = await axios.get("http://localhost:4000/api/v1/user/logout", {withCredentials: true});
            toast.success(res.data.message);
            setIsAuthorized(false);
            setUser(null);
        } catch(err) {
            console.error(err);
            toast.error("Logout failed!");
        }
    }
    return (
        <nav>
            <div>
                <h1>
                    Blog App
                </h1>
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/create">Create</Link></li>
                {
                    isAuthorized ? (<li><button onClick={handleLogout}>Logout</button></li> ) : (<li><Link to="/register">Login/Register</Link></li> )
                }
                
            </ul>
            </div>
        </nav>
    )
}

export default Navbar;
