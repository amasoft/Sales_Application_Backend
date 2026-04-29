import { ReceiptRepository } from "./Receipt.repository";
export class ReceiptService {
  private receiptRepo = new ReceiptRepository();

  async getReceiptByNumber(receiptNo: string) {
    const receipt = await this.receiptRepo.findByReceiptNo(receiptNo);

    if (!receipt) {
      throw new Error("Receipt not found");
    }

    // Shape response for frontend
    return {
      receiptNo: receipt.receiptNo,
      date: receipt.createdAt,
      paymentMethod: receipt.paymentMethod,
      totalAmount: receipt.totalAmount,
      customerName: receipt.salesSummary?.customerName,
      items: receipt.items.map(item => ({
        name: item.productName,
        model: item.productModel,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        lineTotal: item.lineTotal,
      }))
    };
  }
}
