// import { Prisma, PrismaClient } from "@prisma/client";
import { PrismaClient, Prisma } from "../../generated/prisma";  // adjust path as needed

const prisma = new PrismaClient();

export class SalesRepository {
  async createSale(saleData: any) {
    return prisma.$transaction(async (tx: Prisma.TransactionClient) => {
      // Step 1: Create SalesSummary
      const salesSummary = await tx.salesSummary.create({
        data: {
          invoiceNo: `INV-${Date.now()}`,  // simple unique invoice generator
          customerName: saleData.customerName || null,
          paymentMethod: saleData.paymentMethod,
          totalAmount: 0,
          createdById: saleData.createdById,
        },
      });

      let totalAmount = 0;

      // Step 2: Add each SalesItem
      for (const item of saleData.items) {
        const product = await tx.product.findUnique({
          where: { id: item.productId },
        });

        if (!product) throw new Error("Product not found");
        if (product.quantity < item.quantity) {
          throw new Error(`Not enough stock for ${product.name}`);
        }

        const unitPrice = Number(product.price);
        const subtotal = unitPrice * item.quantity;
        totalAmount += subtotal;

        // Create SalesItem
        await tx.salesItem.create({
          data: {
            salesSummaryId: salesSummary.id,
            productId: product.id,
            quantity: item.quantity,
            unitPrice,
            subtotal,
          },
        });

        // Update product stock
        await tx.product.update({
          where: { id: product.id },
          data: { quantity: product.quantity - item.quantity },
        });
      }

      // Step 3: Update totalAmount in SalesSummary
      return tx.salesSummary.update({
        where: { id: salesSummary.id },
        data: { totalAmount },
        include: {
          items: {
            include: { product: true },
          },
        },
      });
    });
  }

  async getSales() {
    const sales = await prisma.salesSummary.findMany({
      where:{isDeleted:false},
      include: {
        createdBy: {
          select: { name: true }
        },
        items: {
          // select: {},
          include: {
            product: {
              select: { id: true, name: true, price: true, productCodeNo: true },

            }
          }
        },

      }
    })
    return sales
  }

  async getSale(sale_id: any) {
    const sales = await prisma.salesSummary.findFirst({
      where: { id: Number(sale_id) },
      include: {
        createdBy: {
          select: { name: true }
        },
        items: {
          include: {
            product: {
              select: {
                id: true
              }
            }
          }
        },

      }
    })
    return sales
  }

  async permanentDeleteSale(sale_id: any) {
    const saleId = Number(sale_id);

    const deletedSale = await prisma.$transaction(async (tx) => {
      // Fetch sale details before deleting
      const sale = await tx.salesSummary.findUnique({
        where: { id: saleId },
        include: {
          items: true,
        },
      });

      if (!sale) {
        throw new Error(`Sale with ID ${saleId} not found`);
      }

      // Delete related items first
      await tx.salesItem.deleteMany({
        where: { salesSummaryId: saleId },
      });

      // Delete the main sale record
      await tx.salesSummary.delete({
        where: { id: saleId },
      });

      return sale;
    });

    return {
      success: true,
      message: "Sale permanently deleted successfully",
      deletedSale: {
        id: deletedSale.id,
        createdAt: deletedSale.createdAt,
        totalItems: deletedSale.items.length,
      },
      timestamp: new Date(),
    };
  }


  async softDeleteSale(sale_id: any) {
    console.log(`deleteSale  ${sale_id}`)
    const salesID = Number(sale_id)
    await prisma.salesSummary.update({
      where: { id: salesID },
      data: { isDeleted: true }
    })
  }
}
