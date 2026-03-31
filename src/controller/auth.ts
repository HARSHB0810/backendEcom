import { NextFunction, Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import AppDataSource from "../datasource";
import { User } from "../models/User";
import { BadRequest, NotFoundError } from "../utils/errors";
import { hashPassword, verifyPassword } from "../utils/password";
import { signJWT, verifyToken } from "../utils/jwt";
import * as dotenv from "dotenv";
import { sessionStore, SessionStore } from "../utils/sessionStore";
import { v4 } from "uuid";
dotenv.config()
export class AuthController {

    register = asyncHandler(async (req: Request<{}, any, any, { usename: string, email: string, password: string }>, res: Response) => {
        const { username, email, password } = req.body
        if (!username)
            throw new NotFoundError("User");

        const userRepo = AppDataSource.getRepository(User)
        const existingUser = await userRepo.findOneBy({ email })

        if (existingUser)
            throw new BadRequest("Email already registered")

        const hashpassword = await hashPassword(password)

        const user = userRepo.create({
            username,
            email,
            password: hashpassword
        })

        await userRepo.save(user)

        res.json({ message: 'User registered successfully' });
    })

    login = asyncHandler(async (req: Request, res: Response) => {
        const { email, password } = req.body

        const user = await AppDataSource.getRepository(User).findOne({ where: { email: email } })


        if (!user || !await verifyPassword(password, user.password))
            throw new BadRequest("Invalid email or password")

        const jti = v4()
        const token = signJWT({ sub: String(user.id), jti, email })

        
        sessionStore.create(jti, {
            userId: user.id,
            username: user.username,
            createdAt: new Date(),
            userAgent: req.headers['user-agent'] || 'Unknown',
            ip: req.ip || 'Unknown',
        })

        console.log(sessionStore.sessions)
        res.cookie(process.env.COOKIE_NAME || "token", token, {
            httpOnly: true,
            sameSite: true,
            maxAge: 5 * 24 * 60 * 60 * 1000
        })

        res.json({ message: 'Logged in successfully' });
    })

    logout = asyncHandler(async(req:Request,res:Response)=>{

        const token = req.cookies[process.env.COOKIE_NAME || "token"]

        const payload = verifyToken(token)

        

        sessionStore.delete(payload.jti as string)

        res.clearCookie(process.env.COOKIE_NAME || "token")

        res.json({message:"Logged out successfully"})

    })
}