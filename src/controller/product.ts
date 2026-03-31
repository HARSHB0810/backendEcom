import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import AppDataSource from "../datasource";
import { User } from "../models/User";
import { Product } from "../models/Product";

export class ProductController{

    getAll = asyncHandler(async(req:Request,res:Response)=>{
        
        const user = await AppDataSource.getRepository(User).find()

        res.json({user:user})
    })

    create = asyncHandler(async(req:Request<{},any,Partial<Product>>,res:Response) => {
        const {name,description,stockQuantity,price} = req.body


        const product = AppDataSource.getRepository(Product).create(req.body)
        await AppDataSource.getRepository(Product).save(product)

        res.json({message:"Product created successfuly"})
    })
}