import * as jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config()
interface JWTPayload extends jwt.JwtPayload{
    sub:string, // id
    email:string
}

const JWT_SECRET = process.env.JWT_SECRET || "secretjwt" 

export function signJWT(payload:JWTPayload & {jti:string}){
    return jwt.sign(payload,JWT_SECRET,{expiresIn:"5d"})
}

export function verifyToken(token: string): JWTPayload{
    return jwt.verify(token, JWT_SECRET) as JWTPayload
}