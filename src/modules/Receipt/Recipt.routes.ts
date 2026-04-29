import { Router } from "express";
import { ReceiptController } from "./Receipt.controller";
const ReceiptRouter = Router();
const controller = new ReceiptController();

ReceiptRouter.get("/:receiptNo", controller.getReceipt);

export default ReceiptRouter;
