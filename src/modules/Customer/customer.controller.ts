import { Request, Response, NextFunction } from "express";
import { CustomerService } from "./customer.service";
import { CreateProductDTO } from "../../DTOS/product.dto";
const service = new CustomerService();
// Your identification has been saved in /home/patrick/.ssh/id_ed25519
// Your public key has been saved in /home/patrick/.ssh/id_ed25519.pub
// The key fingerprint is:
// SHA256:mj6h2Znd8PFzFVuisPJlL45R3itE1JuFMBV7sLRB7Gs amadifaraday@gmail.com
// The key's randomart image is:
// ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIMrCOAfIwqiFTEkaLnEoaez5ZwDC3jqYJgexXg6usJVR amadifaraday@gmail.com


// ssh-ed25519 AArACt3NzaC1lZDI1NTE5AAAAIMrCOAfIwqiFTEkaLnEoaez5ZwDC3jqYJgexXg6tfTTY faraday@gmail.com
export class CustomerController {

    static async addCustomer(req: Request, res: Response) {
        try {
            const newProduct = {
                firstname: req.body.firstName,
                lastname: req.body.lastName,
                phone: req.body.phone,
                email: req.body.email,
                address: req.body.address,
                // gender: req.body.gender, // Remember to hash the password in the service

            };
            console.log("data", newProduct);
            const createdCustomer = await service.createCustomer(newProduct);
            // console.log("createdProduct", JSON.stringify(createdProduct));

            res.status(201).json({
                status: 200,
                message: "Product created successfully",
            });
        } catch (error: any) {
            // console.log("error patr", JSON.stringify(error));
            res.status(500).json({ error: error.message });
        }
    }

    // static async getProductBYID(req: Request, res: Response) {
    //     try {

    //         const { productCodeNo } = req.params

    //         const product = await service.getProductByCode(productCodeNo);
    //         var result = {
    //             id: product?.id,
    //             name: product?.name,
    //             productCodeNo: product?.productCodeNo,
    //             category_name: product?.category?.name || null
    //         };

    //         const formattedProduct = {
    //             ...product,
    //             // category: product?.category.name ?? null,
    //         }
    //         if (!result) {
    //             return res.status(201).json({
    //                 status: 200,
    //                 message: "No product ",
    //             });

    //         }
    //         console.log("createdProduct", JSON.stringify(formattedProduct));

    //         res.status(201).json({
    //             status: 200,
    //             message: "Product fetched  successfully",
    //             product: result,
    //             product_details: product
    //         });
    //     } catch (error: any) {
    //         // console.log("error patr", JSON.stringify(error));
    //         res.status(500).json({ error: error.message });
    //     }
    // }
    static async getCustomers(req: Request, res: Response) {
        try {


            const customers = await service.getCustomers()
            if (!customers) {
                return res.status(201).json({
                    status: 200,
                    message: "No product ",
                });

            }
            const formattedCustomers = customers.map(customer => ({
                ...customer,
                name: `${customer.firstName} ${customer.lastName}`
            }));

            res.status(200).json({
                status: 200,
                count: customers.length,
                message: "Customers fetched  successfully",
                customers: formattedCustomers
            });
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    // static async updateProduct(req: Request, res: Response) {
    //     try {
    //         const productCodeNo = req.body.productCodeNo
    //         console.log("productCodeNo", productCodeNo);

    //         const currentQTY = (req as any).productQTY
    //         // const imageURL =
    //         //     req.body.imageUrl || (req as any).product.imageUrl;
    //         const data = {
    //             name: req.body.name,
    //             description: req.body.description,
    //             price: req.body.price,
    //             sellingPrice: req.body.sellingPrice,
    //             quantity: Number(req.body.quantity), // Remember to hash the password in the service
    //             // imageURL: imageURL,
    //             categoryId: Number(req.body.categoryId),
    //             productType: req.body.productType,
    //             propertise: JSON.stringify(req.body.propertise),
    //             isActive: req.body.isActive === "true",
    //             ...(req.body.imageUrl && { imageURL: req.body.imageUrl })

    //         };


    //         console.log("update data  " + JSON.stringify(data));
    //         const products = await service.updateProduct(productCodeNo, data)
    //         // console.log("createdProduct", JSON.stringify(products));

    //         res.status(201).json({
    //             status: 200,
    //             message: "Product updated  successfully",
    //             product: products
    //         });
    //     } catch (error: any) {
    //         console.log("error patr", JSON.stringify(error));
    //         res.status(500).json({ error: error.message });
    //     }
    // }
}

//  {
//             "id": 8,
//             "name": "iphone",
//             "description": "good phone",
//             "productCodeNo": "\"N34444\"",
//             "price": "3000",
//             "quantity": 3,
//             "imageURL": "rrr",
//             "productType": "iphone",
//             "propertise": "\"red\"",
//             "createdAt": "2025-09-24T05:48:40.097Z",
//             "updatedAt": "2025-09-24T05:48:40.097Z",
//             "categoryId": 1,
//             "category": {
//                 "name": "Mobile Phones"
//             }
//         },