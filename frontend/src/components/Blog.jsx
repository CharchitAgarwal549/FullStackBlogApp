import React from 'react';
import { useEffect, useState, useContext } from 'react';
import { Context } from '../main.jsx';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { toast } from "react-hot-toast";
const Blog = () => {
    const { id } = useParams();
    const [blog, setBlog] = useState(null);
    const [edit, setEdit] = useState(0);
    const [editForm, setEditForm] = useState({
        title: "", content: "", category: "",
    });
    const navigate = useNavigate();
    const { user } = useContext(Context);
    useEffect(() => {
        async function fetchData() {
            try {
                const res = await axios.get(`http://localhost:4000/api/v1/blog/${id}`, { withCredentials: true });
                setBlog(res.data.blog);
                toast.success(res.data.message);
            } catch (err) {
                toast.error(err.message);
            }
        }
        fetchData();
    }, [id]);
    //handleEdit or StartEdit
    const handleEdit = () => {
        setEditForm({
            title: blog.title,
            content: blog.content,
            category: blog.category,
        })
        setEdit(1);
    }
    const handleDelete = async () => {
        try {
            const res = await axios.delete(`http://localhost:4000/api/v1/blog/delete/${blog._id}`, { withCredentials: true });
            toast.success(res.data.message);
            setBlog(null);
            navigate("/");
        } catch (err) {
            console.error(err);
        }
    }
    const endEditing = async () => {
        try {
            const res = await axios.put(`http://localhost:4000/api/v1/blog/update/${blog._id}`, { ...editForm }, { withCredentials: true });
            toast.success(res.data.message);
            setEdit(0);
            setBlog({
                ...blog, title: editForm.title, content: editForm.content, category: editForm.category,
            });
        } catch (err) {
            console.error(err);
            toast.error("Failed to update blog!");
        }
    }
    if (!blog)
        return (<h2>Loading....</h2>)
    return (
        edit === 1 ? (<>
            <input type="text" value={editForm.title} onChange={(e) => { setEditForm({ ...editForm, title: e.target.value }) }} />
            <span>By: {blog.createdBy.name}</span>
            <input type="text" value={editForm.content} onChange={(e) => setEditForm({ ...editForm, content: e.target.value })} />
            <select value={editForm.category} onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}>
                <option value="Technology">Technology</option>
                <option value="Food">Food</option>
                <option value="Sports">Sports</option>
                <option value="Science">Science</option>
            </select>
            <button onClick={endEditing}>Save</button>
        </>) : (
            <div>
                <h1>{blog.title}</h1>
                <span>By: {blog.createdBy.name}</span>
                {/* blog image */}
                <p>{blog.content}</p>{/* only for author */}
                <p>Category: {blog.category}</p>
                {
                    user._id === blog.createdBy._id ? (<>
                        <button onClick={handleEdit}>Edit blog</button>
                        <button onClick={handleDelete}>Delete blog</button>
                    </>) : (<></>)
                }
            </div>

        )
    );
}

export default Blog
