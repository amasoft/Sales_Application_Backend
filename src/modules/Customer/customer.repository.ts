import { Customer } from './../../../node_modules/.prisma/client/index.d';
import { CreateCustomerDTO } from "../../DTOS/customer.dto";
import { prisma } from '../../prisma';

export class CustomerRepository {
  async create(data: CreateCustomerDTO) {

    try {
      return await prisma.customer.create({ data });
    } catch (e: any) {
      console.error("Prisma error:", e.message);
      console.error("Meta:", e.meta);
      throw e.message;
    }

  }

 async findUserByPhoneNumber(phone: string) {
    console.log(`user Email ${phone}`)
    const userExist = await prisma.customer.findUnique({
      where: {  phone }
    })

    return userExist
  }
  async findUserByID(id: number) {
    console.log(`findby iD ${id}`)
    const user = await prisma.customer.findUnique({
      where: { id }
    })

  }
  async getAllCustomers() {
    const customers = await prisma.customer.findMany({
     
    })
    return customers
  }
 
}


