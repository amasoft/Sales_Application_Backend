import { CreateProductDTO } from "../../DTOS/product.dto";
import { prisma } from '../../prisma';

export class ProductRepository {
  async create(data: CreateProductDTO) {

    try {
      return await prisma.product.create({ data });
    } catch (e: any) {
      console.error("Prisma error:", e.message);
      console.error("Meta:", e.meta);
      throw e;
    }

  }

  async findBYCodeNumber(productCodeNo: string) {
    console.log(`findby iD ${productCodeNo}`)
    const product = await prisma.product.findUnique({
      where: { productCodeNo }, include: {
        category: {
          select: {
            name: true
          }
        }
      }
    })

    return product
  }
  async getAllProducts() {
    const products = await prisma.product.findMany({
      where: {
        isActive: true
      },

      include: {
        category: {
          select: { name: true }
        }
      }
    })
    return products
  }
  async updateProduct(productCodeNo: string, data: any) {
    const product = await prisma.product.update({ where: { productCodeNo }, data: data })
    return product
  }
}


