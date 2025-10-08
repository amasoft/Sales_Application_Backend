import { Router } from "express";
import productrouter from "./Product/product.routes";
const router = Router()

router.use("/test", () => {
    console.log("index testing")
})
router.use("/products",productrouter)
export default router