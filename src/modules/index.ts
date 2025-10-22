import { Router } from "express";
import productrouter from "./Product/product.routes";
import salesRouter from "./Sales/Sales.routes";
import summaryRouter from "./Summary/Summary.routes";
const router = Router()

router.use("/test", () => {
    console.log("index testing")
})
router.use("/products",productrouter)
router.use("/sales",salesRouter)
router.use("/summary",summaryRouter)
export default router