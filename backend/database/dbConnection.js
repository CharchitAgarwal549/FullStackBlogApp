import mongoose from "mongoose";

export const dbConnection = () => {
  mongoose
    .connect(process.env.MONGO_DB_URI, {
      dbName: "blog_app",
    })
    .then(() => {
      console.log("Connected to database.");
    })
    .catch((err) => {
      console.log("some error occured ->", err);
    });
};
