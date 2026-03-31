import { Router } from "express";
import { CartController } from "../controller/cart";

const cartRouter = Router()
const cartController = new CartController()
cartRouter.post("/",cartController.addToCart)

export default cartRouter