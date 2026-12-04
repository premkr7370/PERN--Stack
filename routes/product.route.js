import express from "express";
import { createCategory, createProduct, deleteProduct, filterProduct, getproductById, getProducts, getProductStats, groupByPrice, searchProduct, updateProduct, updateProductCategories } from "../controllers/product.controller.js";

const productRouter = express.Router()

productRouter.post("/create" , createProduct)

productRouter.get("/all" , getProducts)

productRouter.get("/get/:id",getproductById)

productRouter.put("/update/:id",updateProduct)

productRouter.delete("/delete/:id",deleteProduct)

productRouter.get("/filter",filterProduct)

productRouter.post("/create-category",createCategory)

productRouter.put("/update-categories",updateProductCategories)

productRouter.get("/get-stats",getProductStats)

productRouter.get("/groupby",groupByPrice)

productRouter.get("/searching",searchProduct)




export default productRouter