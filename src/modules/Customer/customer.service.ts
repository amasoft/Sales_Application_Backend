// import { Product } from './../../generated/prisma/index.d';
// import { PrismaClient, Prisma } from "../../generated/prisma";
import { CreateProductDTO } from "../../DTOS/product.dto";
import { CustomerRepository } from "./customer.repository";
import { CreateCustomerDTO } from "../../DTOS/customer.dto";
// const prisma = new PrismaClient();
const customerRepo = new CustomerRepository();

export class CustomerService {
    async createCustomer(data: any) {
        const dto: CreateCustomerDTO = {

            firstName: data.firstname,
            lastName: data.lastname,
            phone: data.phone,
            email: data.email,
            address: data.address,
            // gender: data.gender,

        };
        const product = await customerRepo.create(dto);

        return product
    }
    async findUserByPhoneNumber(userPhoneNumber: string) {
        console.log(`findby iD service ${userPhoneNumber}`)

        const user = await customerRepo.findUserByPhoneNumber(userPhoneNumber);
        return user
    }
     async findUserByID(id: number) {
        console.log(`findby iD service ${id}`)

        const user = await customerRepo.findUserByID(id);
        return user
    }
    async getCustomers() {

        const products = await customerRepo.getAllCustomers()
        return products
    }

}