import { Router } from "express";
import productrouter from "./Product/product.routes";
import salesRouter from "./Sales/Sales.routes";
import summaryRouter from "./Summary/Summary.routes";
import ReceiptRouter from "./Receipt/Recipt.routes";
import customerrouter from "./Customer/customer.routes";
import authrouter from "./Admin/auth.routes";
const router = Router()

router.use("/test", () => {
    console.log("index testing")
})
router.use("/products",productrouter)
router.use("/sales",salesRouter)
router.use("/summary",summaryRouter)
router.use("/receipts",ReceiptRouter)
router.use("/customer",customerrouter)
// router.use("/admin",authrouter)
router.use("/auth",authrouter)


export default router