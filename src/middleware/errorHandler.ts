import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/errors"

export function errorHandler(
    error:Error,
    req:Request,
    res:Response,
    next:NextFunction
){
    if(error instanceof AppError){
        return res.status(error.statusCode).json({statusCode:error.statusCode,message:error.message})
    }
    console.log(error)
    return res.status(500).json({error:error,message:"Server side error"})
}