import { Request, Response, NextFunction } from "express";
import { ProductService } from "./product.service";
import { CreateProductDTO } from "../../DTOS/product.dto";
const service = new ProductService();

export class ProductController {

    static async addProduct(req: Request, res: Response) {
        try {
            const newProduct = {
                name: req.body.name,
                description: req.body.description,
                productCodeNo: req.body.productCodeNo,
                price: req.body.price,
                quantity: Number(req.body.quantity), // Remember to hash the password in the service
                imageURL: req.body.imageUrl,
                categoryId: Number(req.body.categoryId),
                productType: req.body.productType,
                propertise: JSON.stringify(req.body.propertise),
            };
            console.log("data", newProduct);
            const createdProduct = await service.createProduct(newProduct);
            console.log("createdProduct", JSON.stringify(createdProduct));

            res.status(201).json({
                status: 200,
                message: "Product created successfully",
            });
        } catch (error: any) {
            // console.log("error patr", JSON.stringify(error));
            res.status(500).json({ error: error.message });
        }
    }

    static async getProductBYID(req: Request, res: Response) {
        try {

            const { productCodeNo } = req.params

            const product = await service.getProductByCode(productCodeNo);
            const formattedProduct = {
                ...product, category: product?.category.name ?? null
            }
            if (!formattedProduct) {
                return res.status(201).json({
                    status: 200,
                    message: "No product ",
                });

            }
            console.log("createdProduct", JSON.stringify(formattedProduct));

            res.status(201).json({
                status: 200,
                message: "Product fetched  successfully",
                product: formattedProduct
            });
        } catch (error: any) {
            // console.log("error patr", JSON.stringify(error));
            res.status(500).json({ error: error.message });
        }
    }
    static async getAllProducts(req: Request, res: Response) {
        try {


            const products = await service.getProducts()
            if (!products) {
                return res.status(201).json({
                    status: 200,
                    message: "No product ",
                });

            }
            console.log("createdProduct", JSON.stringify(products));

            res.status(201).json({
                status: 200,
                message: "Product fetched  successfully",
                product: products
            });
        } catch (error: any) {
            // console.log("error patr", JSON.stringify(error));
            res.status(500).json({ error: error.message });
        }
    }

    static async updateProduct(req: Request, res: Response) {
        try {
            const productCodeNo  = req.body.productCodeNo
            console.log("productCodeNo", productCodeNo);

            const data = {
                name: req.body.name,
                description: req.body.description,
                price: req.body.price,
                quantity: Number(req.body.quantity), // Remember to hash the password in the service
                imageURL: req.body.imageUrl,
                categoryId: Number(req.body.categoryId),
                productType: req.body.productType,
                propertise: JSON.stringify(req.body.propertise),
            };
            console.log("data  ", JSON.stringify(data));
            const products = await service.updateProduct(productCodeNo, data)
            console.log("createdProduct", JSON.stringify(products));

            res.status(201).json({
                status: 200,
                message: "Product updated  successfully",
                product: products
            });
        } catch (error: any) {
            // console.log("error patr", JSON.stringify(error));
            res.status(500).json({ error: error.message });
        }
    }
}

