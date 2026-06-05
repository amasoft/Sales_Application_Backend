// import { Product } from './../../generated/prisma/index.d';
// import { PrismaClient, Prisma } from "../../generated/prisma";
import { CreateProductDTO } from "../../DTOS/product.dto";
import { ProductRepository } from "./product.repository";

// const prisma = new PrismaClient();
const productRepo = new ProductRepository();

export class ProductService {
    async createProduct(data: any) {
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
            isActive:data.isActive
    
        };
        const product = await productRepo.create(dto);

        return product
    }
    async getProductByCode(productCode:string){
    console.log(`findby iD service ${productCode}`)

        const product =await productRepo.findBYCodeNumber(productCode)
        return product
    }

     async getProducts(){

        const products =await productRepo.getAllProducts()
        return products
    }

    async updateProduct(productCode:string,data:any){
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
            isActive:data.isActive

        };
        const product=await productRepo.updateProduct(productCode,dto)
        return product
    }
}