import React, { useContext } from 'react';
import Navbar from './Navbar.jsx';
import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Context } from '../main.jsx';
import axios from "axios";
import toast from "react-hot-toast";
const Home = () => {
    const [search, setSearch] = useState("");
    const [allBlogs, setAllBlogs] = useState([]);
    const { isAuthorized } = useContext(Context);
    const navigate  = useNavigate();
    useEffect(() => {
        async function fetchData() {
            try {
                const res = await axios.get("http://localhost:4000/api/v1/blog", {
                    withCredentials: true,
                });
                toast.success(res.data.message);
                setAllBlogs(res.data.blogs);
            } catch (err) {
                console.error("Error fetching blogs:", err);
            }
        }
        fetchData();
    }, []);
    // Search funciton
    const filteredAllBlogs = useMemo(() => {
        if (allBlogs === null || allBlogs.length === 0) return [];
        return allBlogs.filter((blog) => {
            return blog.title.toLowerCase().includes(search.toLowerCase());
        })
    }, [search, allBlogs]);
    
    const openBlog = (id) => {
        if (!isAuthorized) {
            // redirect to register page
            toast.error("You need to be logged in to read the blog.");
            return navigate("/register");
        } else {
            // redirect to /blog:id page
            return navigate(`/blog/${id}`);
        }
    }
    return (
        <div>
            <label>Search Bar:</label>
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} />
            {
                filteredAllBlogs.length > 0 ?
                    filteredAllBlogs.map((blog) => {
                        return (
                            <div key={blog._id}>
                                <h1>{blog.title}</h1>
                                <p>Author: {blog.createdBy.name}</p>
                                {blog.image && <img src={blog.image} alt="Blog Cover" style={{ width: "300px" }} />}
                                <p>Category: {blog.category}</p>
                                <p>{blog.content}</p>
                                <button onClick={()=> openBlog(blog._id)}>Read more</button>
                            </div>
                        )
                    }) : <p>No blogs to show.</p>
            }
        </div>
    )
}

export default Home
