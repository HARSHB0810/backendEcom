import { Router } from "express";
import { AuthController } from "../controller/auth";
import { validateReq } from "../middleware/auth.middleware";

const authRouter = Router()
const authController = new AuthController()

authRouter.post("/register",validateReq,authController.register)
authRouter.post("/login",validateReq,authController.login)

export default authRouter