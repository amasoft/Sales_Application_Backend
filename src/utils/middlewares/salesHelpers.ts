import { Request, Response, NextFunction } from "express";
import { SalesService } from "../../modules/Sales/Sales.service";

const salesService = new SalesService()
export const checkSalesExist = async (req: Request, res: Response, next: NextFunction) => {

    console.log("Checking if Sales  exists...", req.params.saleID);
    try {
        const sale_id = req.params.saleID;
        const isSales = await salesService.getSale(sale_id)

        if (!isSales) {
            return res.json({
                status: 409,
                message: "Sales  Does Not Exist",
            });
        }
        next();
    } catch (error: any) {
        console.log("SalesExist", error.message);
        throw new Error("Error checking Sales : " + error.message); // Ensure the error is thrown
    }
};