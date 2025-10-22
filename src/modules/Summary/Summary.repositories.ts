import { PrismaClient, Product, Prisma } from "../../generated/prisma";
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
    // include: {
    //   items: true,
    // },
  });

  return {
    todayTotalItem: result._sum.quantity || 0,
    totalAmount: result._sum.subtotal || 0,
    sales,
  };
}


}