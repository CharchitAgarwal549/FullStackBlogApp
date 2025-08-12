import express from "express";
import { login, register, logout, getUser } from "../controllers/userController.js";
import { isAuthenticated } from "../middlewares/auth.js";
const router = express.Router();

router.post("/login", login);
router.post("/register", register);
router.get("/logout", isAuthenticated, logout);
router.get("/getUser", isAuthenticated, getUser);

export default router;