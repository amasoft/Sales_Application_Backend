import { Request, Response } from "express";
import { ReceiptService } from "./Receipts.service";
const receiptService = new ReceiptService();

export class ReceiptController {

  async getReceipt(req: Request, res: Response) {
    console.log("TESTING GET RECEIPT")
    try {
        const { receiptNo } = req.params;
        console.log("TESTING GET RECEIPT"+receiptNo)

      const receipt = await receiptService.getReceiptByNumber(receiptNo);

      return res.status(200).json({
        success: true,
        data: receipt
      });
    } catch (error: any) {
      return res.status(404).json({
        success: false,
        message: error.message
      });
    }
  }
}
