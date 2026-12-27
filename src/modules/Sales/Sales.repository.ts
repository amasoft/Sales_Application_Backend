import { Prisma } from "@prisma/client";
import { prisma } from '../../prisma';
export class SalesRepository {

  async createSale(saleData: any) {
    return prisma.$transaction(async (tx: Prisma.TransactionClient) => {

      // Step 1: Create SalesSummary
      const salesSummary = await tx.salesSummary.create({
        data: {
          invoiceNo: `INV-${Date.now()}`,
          customerName: saleData.customerName || null,
          paymentMethod: saleData.paymentMethod,
          totalAmount: 0,
          createdById: saleData.createdById,
        },
        include: {
          createdBy: true
        }
      });

      let totalAmount = 0;
      const receiptItemsBuffer: any[] = []; // snapshot storage

      // Step 2: Process items
      for (const item of saleData.items) {
        const product = await tx.product.findUnique({
          where: { id: item.productId },
        });

        if (!product) throw new Error("Product not found");
        if (product.quantity < item.quantity) {
          throw new Error(`Not enough stock for ${product.name}::available:${product.quantity}`);
        }
        if (item.sellingPrice <= product.price) {
          throw new Error(`Selling price cant be less or Equal to unit price: ${product.price} for  ${product.name}`);
        }
        const sellingPrice = Number(item.sellingPrice);

        const unitPrice = Number(product.price);
        // const subtotal = unitPrice * item.quantity;
        const subtotal = sellingPrice * item.quantity;
        totalAmount += subtotal;

        // Create SalesItem
        await tx.salesItem.create({
          data: {
            salesSummaryId: salesSummary.id,
            productId: product.id,
            quantity: item.quantity,
            unitPrice,
            subtotal,
            sellingPrice
          },
        });

        // Prepare snapshot for receipt
        receiptItemsBuffer.push({
          productName: product.name,
          // productModel: product.propertise?.model || null,
          quantity: item.quantity,
          unitPrice,
          lineTotal: subtotal,
        });

        // Update stock
        await tx.product.update({
          where: { id: product.id },
          data: { quantity: product.quantity - item.quantity },
        });
      }

      // Step 3: Update totalAmount in SalesSummary
      const updatedSale = await tx.salesSummary.update({
        where: { id: salesSummary.id },
        data: { totalAmount },
        include: {
          createdBy: {
            select: {
              id: true,
              firstName: true,
              surname: true
            }
          }
        }
      });

      // =========================
      // ✅ Step 4: Create Receipt
      // =========================

      const receipt = await tx.receipt.create({
        data: {
          receiptNo: `RCP-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${Date.now()}`,
          salesSummaryId: updatedSale.id,
          totalAmount,
          paymentMethod: updatedSale.paymentMethod,
          items: {
            create: receiptItemsBuffer.map(item => ({
              productName: item.productName,
              productModel: item.productModel,
              quantity: item.quantity,
              unitPrice: item.unitPrice,
              lineTotal: item.lineTotal,
            }))
          }
        },
        include: {
          items: true
        }
      });

      // =========================
      // Step 5: Return everything
      // =========================

      return {
        sale: updatedSale,
        receipt
      };
    });
  }


  async getSales(userID: number) {
    const sales = await prisma.salesSummary.findMany({
      where: { isDeleted: false, createdById: userID },
      orderBy: {
        createdAt: "desc"
      },
      include: {
        createdBy: {
          select: { surname: true, firstName: true }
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
          select: { surname: true }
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
    return await prisma.salesSummary.update({
      where: { id: salesID },
      data: { isDeleted: true }
    })
  }
}


//main sales controntolleer
// async createSale(saleData: any) {
//   return prisma.$transaction(async (tx: Prisma.TransactionClient) => {
//     // Step 1: Create SalesSummary
//     const salesSummary = await tx.salesSummary.create({
//       data: {
//         invoiceNo: `INV-${Date.now()}`,  // simple unique invoice generator
//         customerName: saleData.customerName || null,
//         paymentMethod: saleData.paymentMethod,
//         totalAmount: 0,
//         createdById: saleData.createdById,
//       },
//     });

//     let totalAmount = 0;

//     // Step 2: Add each SalesItem

//     //a:fetch each produt details
//     for (const item of saleData.items) {
//       const product = await tx.product.findUnique({
//         where: { id: item.productId },
//       });
//       //b:check product Availability
//       if (!product) throw new Error("Product not found");
//       if (product.quantity < item.quantity) {
//         throw new Error(`Not enough stock for ${product.name}`);
//       }

//       const unitPrice = Number(product.price);
//       const subtotal = unitPrice * item.quantity;
//       totalAmount += subtotal;

//       // Create SalesItem
//       await tx.salesItem.create({
//         data: {
//           salesSummaryId: salesSummary.id,
//           productId: product.id,
//           quantity: item.quantity,
//           unitPrice,
//           subtotal,
//         },
//       });

//       // Update product stock
//       await tx.product.update({
//         where: { id: product.id },
//         data: { quantity: product.quantity - item.quantity },
//       });
//     }

//     // Step 3: Update totalAmount in SalesSummary
//     return tx.salesSummary.update({
//       where: { id: salesSummary.id },
//       data: { totalAmount },
//       include: {
//         items: {
//           include: { product: true },
//         },
//       },
//     });
//   });
// }
