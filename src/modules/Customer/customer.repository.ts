import { Customer } from './../../../node_modules/.prisma/client/index.d';

// import { PrismaClient } from "@prisma/client";
import { Prisma, PrismaClient } from "@prisma/client";

import { CreateProductDTO } from "../../DTOS/product.dto";
import { CreateCustomerDTO } from "../../DTOS/customer.dto";
const prisma = new PrismaClient();

export class CustomerRepository {
  async create(data: CreateCustomerDTO) {

    try {
      return await prisma.customer.create({ data });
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
  async getAllCustomers() {
    const customers = await prisma.customer.findMany({
     
    })
    return customers
  }
  async updateProduct(productCodeNo: string, data: any) {
    const product = await prisma.product.update({ where: { productCodeNo }, data: data })
    return product
  }
}


