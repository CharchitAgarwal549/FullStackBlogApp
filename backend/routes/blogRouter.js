import express from "express";
import {
  createBlog,
  getAllBlogs,
  singleBlog,
  updateBlog,
  deleteBlog,
} from "../controllers/blogController.js";
import { isAuthenticated } from "../middlewares/auth.js";
// import { upload } from "../server.js";

const router = express.Router();

router.post("/create", isAuthenticated, createBlog);
router.delete("/delete/:id", isAuthenticated, deleteBlog);
router.put("/update/:id", isAuthenticated, updateBlog);
router.get("/", getAllBlogs);
router.get("/:id", singleBlog);

export default router;
