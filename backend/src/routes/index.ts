import { Router } from "express";
import authRoute from "./authRoute";
import blogRoute from "./blogRoute";
import { authMiddleware } from "../controller/middleware";

const router = Router();

router.use("/auth", authRoute);
router.use(authMiddleware);
router.use("/blogs", blogRoute);

export default router;