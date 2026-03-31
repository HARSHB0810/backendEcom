import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import AppDataSource from "../datasource";
import { Cart } from "../models/Cart";
import { CartItem } from "../models/CartItem";
import { Product } from "../models/Product";

export class CartController{

    addToCart = asyncHandler(async(req:Request<{},any,{productId:number,quantity:number}>,res:Response) => {

        const {productId , quantity} = req.body

        let cart = await AppDataSource.getRepository(Cart).findOne({where:{user:req.user}})

        if(!cart){
            cart =  AppDataSource.getRepository(Cart).create({user:req.user})
           await AppDataSource.getRepository(Cart).save(cart)
        }
        const product = await AppDataSource.getRepository(Product).findOneBy({id:productId})
        if(product){
        const cartItem = AppDataSource.getRepository(CartItem).create({product:product,quantity,cart:cart})
        await AppDataSource.getRepository(CartItem).save(cartItem)
        }

        res.json({message:"Cart created Successfully"})

    })
}
