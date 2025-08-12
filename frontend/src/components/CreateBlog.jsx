import React, { useState, useEffect } from 'react'; 
import { toast } from "react-hot-toast";
import axios from "axios";
import { Context } from "../main.jsx";
import { useContext } from "react";
import { useNavigate } from 'react-router-dom';
const CreateBlog = () => {
    const [blogData, setBlogData] = useState({
        title: "",
        content: "",
        image: "",
        category: "Technology", // Default category
    });
    const navigate = useNavigate();
    const { isAuthorized } = useContext(Context);
    useEffect(() => {
        if (!isAuthorized) {
            toast.error("You need to login first!");
            navigate("/login");
        }
    }, [isAuthorized, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault(); // Prevents page reload

        try {
            const res = await axios.post("http://localhost:4000/api/v1/blog/create", blogData, { withCredentials: true });
            toast.success(res.data.message);
            setBlogData({ title: "", content: "", category: "Technology", image: "" }); // Reset form
        } catch (err) {
            console.error(err);
            toast.error("Failed to create blog.");
        }
    };

    return (
        <div>
            <h1>Create New Blog</h1>
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    value={blogData.title} 
                    onChange={(e) => setBlogData({ ...blogData, title: e.target.value })} 
                    placeholder="Title" 
                    required 
                />
                <textarea 
                    value={blogData.content} 
                    onChange={(e) => setBlogData({ ...blogData, content: e.target.value })} 
                    placeholder="Content" 
                    required 
                />
                <select 
                    value={blogData.category} 
                    onChange={(e) => setBlogData({ ...blogData, category: e.target.value })}
                >
                    <option value="Technology">Technology</option>
                    <option value="Food">Food</option>
                    <option value="Sports">Sports</option>
                    <option value="Science">Science</option>
                </select>
                {/* Upload Image (Optional) */}
                <input type="file" accept="image/*" onChange={(e) => setBlogData({...blogData, image: e.target.files[0]})} />
                <button type="submit">Publish Blog</button>
            </form>
        </div>
    );
};

export default CreateBlog;
