import { NextFunction, Request, Response } from "express";
import { BadRequest, NotFoundError, UnauthorizedError } from "../utils/errors";
import { verifyToken } from "../utils/jwt";
import AppDataSource from "../datasource";
import { User } from "../models/User";
import { asyncHandler } from "../utils/asyncHandler";
import * as dotenv from "dotenv"
import { sessionStore, SessionStore } from "../utils/sessionStore";

dotenv.config()

 function validateReq(req:Request<{},any,any,{username:string,email:string,password:string}>,res:Response,next:NextFunction){

    const {email,password} = req.body

    if(!email || !password )
        throw new BadRequest("Email or Password required")
        
    next()
}      

async function validateUser(req:Request,res:Response,next:NextFunction){

    const token = req.cookies["token"]

    if(!token)
        throw new UnauthorizedError("Unauthorized access")
    
    const payload = verifyToken(token)
    console.log(payload.jti)
    console.log(sessionStore.get(payload.jti as string))
    if(!sessionStore.get(payload.jti as string)) 
        throw new UnauthorizedError("Account locked or session expired");
    
    if(typeof payload === 'object' && payload.sub){
        const user = await AppDataSource.getRepository(User).findOneBy({id:Number(payload.sub)})
        if(!user)
            throw new NotFoundError("User")
        req.user = user
    }

    next()
}

export {validateReq,validateUser}