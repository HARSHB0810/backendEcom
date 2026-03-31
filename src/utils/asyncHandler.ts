
import {NextFunction, Request,Response} from 'express'

export function asyncHandler(func:(req:Request<any,any,any,any>,res:Response,next:NextFunction) => Promise<any>){
    return (req:Request,res:Response,next:NextFunction) => {

        Promise.resolve(func(req,res,next)).catch(next)
    }
}