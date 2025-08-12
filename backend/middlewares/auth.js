import User from "../models/userSchema.js";
import jwt from "jsonwebtoken";

export const isAuthenticated = async (req, res, next) => {
  try {
    const { token } = req.cookies;
    if (!token) {
      return res.status(400).json({
        success: false,
        message: "User not authorised",
      });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    const foundedUser = await User.findById(decoded.id);
    if (!foundedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    req.user = foundedUser;
    next();
  } catch (err) {
    next(err);
  }
};
