import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { useContext, useEffect } from "react";
import axios from "axios";
import { Context } from "./main.jsx";
import Navbar from "./components/Navbar.jsx";
import Home from "./components/Home.jsx";
import CreateBlog from "./components/CreateBlog.jsx";
import Blog from "./components/Blog.jsx";
import Login from "./components/Login.jsx"; 
import Register from "./components/Register.jsx"; 
import NotFound from "./components/NotFound.jsx";

function App() {
  const { setIsAuthorized, setUser } = useContext(Context);

  useEffect(() => {
    async function checkLoginStatus() {
      try {
        const res = await axios.get("http://localhost:4000/api/v1/user/getUser", {
          withCredentials: true,
        });
        setUser(res.data.user);
        setIsAuthorized(true);
      } catch (e) {
        console.error("Error fetching user:", e);
        setUser(null);
        setIsAuthorized(false);
      }
    }
    checkLoginStatus();
  }, [setIsAuthorized, setUser]);

  return (
    <Router>
      <Navbar />
      <Toaster />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreateBlog />} />
        <Route path="/blog/:id" element={<Blog />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
