import { Prisma, PrismaClient } from "@prisma/client";
import { CreateProductDTO } from "../../DTOS/product.dto";

const prisma = new PrismaClient();

export class SummaryRepository {
  //get today total sale
  // async getTodaysSale() {
  //     const startOfDay = new Date();
  //     startOfDay.setUTCHours(0, 0, 0, 0);

  //     const endOfDay = new Date();
  //     endOfDay.setUTCHours(23, 59, 59, 999);
  //     const sales = await prisma.salesSummary.findMany({
  //         where: {
  //             date: {
  //                 gte: startOfDay,
  //                 lte: endOfDay
  //             }
  //         }
  //     })

  //     return sales
  // }

  async getTodaysSale() {
    const startOfDay = new Date();
    startOfDay.setUTCHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setUTCHours(23, 59, 59, 999);

    // Aggregate directly in the database
    const result = await prisma.salesItem.aggregate({
      _sum: {
        quantity: true,
        subtotal: true,
        sellingPrice:true
      },
      where: {
        salesSummary: {
          date: {
            gte: startOfDay,
            lte: endOfDay,
          },
          isDeleted: false,
        },
      },
    });

    // Get today's sales records (if you want to return them too)
    const sales = await prisma.salesSummary.findMany({
      where: {
        date: {
          gte: startOfDay,
          lte: endOfDay,
        },
        isDeleted: false,
      },
      include: {
        createdBy: true,
      },

    });


    const formattedData = await Promise.all(
      sales.map(async (sale) => {


        if (!sale.createdById) {
          return {
            saleId: null,
            saleName: "Unknown",
          };
        }

        const user = await prisma.user.findUnique({
          where: {
            id: sale.createdById,
          },
        });
//get produt details 

// const product =await prisma.product.fin
        return {
          saleId: sale.createdById,
          saleName: user?.name || "Unknown",
          invoiceNo: sale.invoiceNo,
          quantity: result._sum.quantity,
          product_details: result,
          customerName: sale.customerName,

          totalAmount: sale.totalAmount,

          paymentMethod: sale.paymentMethod,

          status: sale.status,

          createdBy: sale.createdBy?.name || "Unknown",

          date: sale.date,
          // totalSales: sale._sum.totalAmount || 0,

          // totalTransactions:    sale._count.id,
        };
      })
    );

    return {
      todayTotalItem: result._sum.quantity || 0,
      totalAmount: result._sum.subtotal || 0,
      sales: formattedData
      // formattedData
    };
  }


}