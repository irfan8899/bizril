import express from "express";
import { login, register } from "../controllers/auth.controller.js";
import { verifyToken } from "../middlewares/verifyToken.js";
import { getMe } from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", verifyToken, getMe);

export default router;
