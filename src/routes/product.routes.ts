import { Router } from "express";
import { ProductController } from "../controller/product";

const productRouter = Router()
const productController = new ProductController()

productRouter.get("/",productController.getAll)
productRouter.post("/",productController.create)

export default productRouter