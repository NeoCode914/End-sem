import { Router } from "express";
import { register, login } from "../controller/authController";
import { createBlog, getBlogs } from "../controller/blogController";

const router = Router();

router.get("/getBlogs", getBlogs);
router.post("/createBlog", createBlog);

export default router;