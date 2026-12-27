
// const prisma = new PrismaClient();
import { prisma } from '../../prisma';
import { registerAdminDto } from '../../DTOS/AdminDTOS/registerAdmin.dto';
import { Role } from '@prisma/client';

type CreateUserData = registerAdminDto & { role: Role };

export class AuthRepository {
  async create(data: CreateUserData) {

    try {
      return await prisma.user.create({ data });
    } catch (e: any) {
      console.error("Prisma error:", e.message);
      console.error("Meta:", e.meta);
      throw e;
    }

  }

  async findUserByEmail(email: string) {
    console.log(`findby iD ${email}`)
    const user = await prisma.user.findUnique({
      where: { email }
    })

    return user
  }
  async findUserByID(id: number) {
    console.log(`findby iD ${id}`)
    const user = await prisma.user.findUnique({
      where: { id }
    })

    return user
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


