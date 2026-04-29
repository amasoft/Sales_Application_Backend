import { PrismaClient} from "@prisma/client";
const prisma = new PrismaClient();

export class ReceiptRepository {

    async findByReceiptNo(receiptNo: string) {
        return prisma.receipt.findUnique({
            where: { receiptNo },
            include: {
                items: true,
                salesSummary: {
                    select: {
                        invoiceNo: true,
                        date: true,
                        customerName: true,
                    }
                }
            }
        });
    }

    async findBySaleId(salesSummaryId: number) {
        return prisma.receipt.findFirst({
            where: { salesSummaryId },
            include: { items: true }
        });
    }
}
