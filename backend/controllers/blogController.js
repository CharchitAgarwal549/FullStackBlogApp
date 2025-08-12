import { Blog } from "../models/blogSchema.js";

export const createBlog = async (req, res, next) => {
  try {
    const { title, content, category } = req.body;
    // const imageUrl = req.file?.path;
    if (!title)
      return res.status(400).json({
        success: false,
        message: "Title is required for the blog",
      });
    const newBlog = await Blog.create({
      title,
      content,
      category,
      // image: imageUrl,
      createdBy: req.user._id,
    });
    res.status(201).json({
      success: true,
      message: "Blog created successfully",
      newBlog,
    });
  } catch (err) {
    next(err);
  }
};

export const getAllBlogs = async (req, res, next) => {
  try {
    const blogs = await Blog.find().populate("createdBy", "name");
    res.status(200).json({
      success: true,
      message: "Blogs fetched successfully!",
      blogs,
    });
  } catch (err) {
    next(err);
  }
};

export const singleBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id).populate("createdBy", "name");
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "Blog found!",
      blog,
    });
  } catch (err) {
    next(err);
  }
};

export const updateBlog = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, content, category } = req.body;
    //let blog = await Blog.findById(id);
    const blog = await Blog.findByIdAndUpdate(
      id,
      { title, content, category },
      { new: true, runValidators: true }
    );
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "Blog updated successfully",
      blog,
    });
  } catch (err) {
    next(err);
  }
};

export const deleteBlog = async (req, res, next) => {
  try {
    const id = req.params.id;
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }
    await Blog.findByIdAndDelete(id);
    res.status(200).json({
      success: true,
      message: "Blog deleted successfully",
    });
  } catch (err) {
    next(err);
  }
};
