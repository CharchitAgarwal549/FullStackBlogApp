import mongoose from "mongoose";


const blogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Please give the title"]
    }, 
    content: {
        type: String,
    }, 
    category: {
        type: String,
    },
    createdBy: {
        type: mongoose.Schema.ObjectId,
        ref: "User",
        required: true,
    },
});

export const Blog = mongoose.model("Blog", blogSchema);
