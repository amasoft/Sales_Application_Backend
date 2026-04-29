import { Request, Response, NextFunction } from "express";
import { SalesService } from "./Sales.service";

const salesService = new SalesService()
export class SalesController {

    static async addSales(req: Request, res: Response) {
        // return res.status(200).json({ success: true })

        try {
            const saleData = req.body;
            const result = await salesService.addSale(saleData);
            console.log("addSales results", JSON.stringify(result));

            res.status(201).json({
                message: "Sale recorded successfully",
                data: result,
            });
        } catch (err: any) {
            console.log("addSales" + err);
            res.status(400).json({
                status: 400,
                message: err.message,
            });
        }
    }

    static async getSales(req: Request, res: Response) {
        try {


            const sales = await salesService.getSales()
            if (!sales) {
                return res.status(201).json({
                    status: 200,
                    message: "No sales  ",
                });

            }
            console.log("createdProduct", JSON.stringify(sales));

            res.status(201).json({
                status: 200,
                count: sales.length,
                message: "Product fetched  successfully",
                products: sales
            });
        } catch (error: any) {
            // console.log("error patr", JSON.stringify(error));
            res.status(500).json({ error: error.message });
        }


    }

    static async getSale(req: Request, res: Response) {
        try {

            const sale_id = req.params.saleID
            console.log(`get sale ${sale_id}`)
            const sales = await salesService.getSale(sale_id)
            if (!sales) {
                return res.status(401).json({
                    status: 200,
                    message: "No sales  ",
                });

            }
            console.log("createdProduct", JSON.stringify(sales));

            res.status(200).json({
                status: 200,
                message: "Product fetched  successfully",
                product: sales
            });
        } catch (error: any) {
            // console.log("error patr", JSON.stringify(error));
            res.status(500).json({ error: error.message });
        }


    }
    static async permanentDeleteSale(req: Request, res: Response) {
        try {

            const sale_id = req.params.saleID
            console.log(`get sale ${sale_id}`)
            const isSales = await salesService.getSale(sale_id)

            if (!isSales) {
                return res.status(200).json({
                    status: 200,
                    message: "No sales  ",
                });

            }
            const sales = await salesService.permanentDeleteSale(sale_id)
            console.log("createdProduct", JSON.stringify(sales));

            res.status(200).json({
                sales
            });
        } catch (error: any) {
            // console.log("error patr", JSON.stringify(error));
            res.status(500).json({ error: error.message });
        }


    }

    static async softDeleteSale(req: Request, res: Response) {
        try {

            const sale_id = req.params.saleID
            console.log(`get sale ${sale_id}`)
            const isSales = await salesService.getSale(sale_id)

            if (!isSales) {
                return res.status(201).json({
                    status: 200,
                    message: "No sales  ",
                });

            }
            const sales = await salesService.softDeleteSale(sale_id)
            console.log("createdProduct", JSON.stringify(sales));

            res.status(201).json({
                status: 200,
                message: "Product fetched  successfully",
                product: sales
            });
        } catch (error: any) {
            // console.log("error patr", JSON.stringify(error));
            res.status(500).json({ error: error.message });
        }


    }
}