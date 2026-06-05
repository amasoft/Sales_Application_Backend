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
            // name: data.name,
            // description: data.description,
            // productCodeNo: data.productCodeNo,
            // price: data.price,
            // sellingPrice: data.sellingPrice,
            // quantity: data.quantity,
            // imageURL: data.imageURL,
            // productType: data.productType,
            // propertise: data.propertise,
            // categoryId: data.categoryId,
            // isActive:data.isActive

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
    async getProductByCode(productCode: string) {
        console.log(`findby iD service ${productCode}`)

        const product = await customerRepo.findBYCodeNumber(productCode)
        return product
    }

    async getCustomers() {

        const products = await customerRepo.getAllCustomers()
        return products
    }

    async updateProduct(productCode: string, data: any) {
        const dto: CreateProductDTO = {
            name: data.name,
            description: data.description,
            productCodeNo: data.productCodeNo,
            price: data.price,
            sellingPrice: data.sellingPrice,
            quantity: data.quantity,
            imageURL: data.imageURL,
            productType: data.productType,
            propertise: data.propertise,
            categoryId: data.categoryId,
            isActive: data.isActive

        };
        const product = await customerRepo.updateProduct(productCode, dto)
        return product
    }
}