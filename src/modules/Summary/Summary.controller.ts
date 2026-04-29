import { Request, Response, NextFunction } from "express";
import { SummaryRepository } from "./Summary.repositories";
import { SummaryService } from "./Summary.service";

const summaryService = new SummaryService()
export class SummaryController {
//  totalQuantity: result._sum.quantity || 0,
//     totalAmount: result._sum.subtotal || 0,
//     sales,
    static async getTodaysSales(req: Request, res: Response) {
        // return res.status(200).json({ success: true })
        const sales = await summaryService.getTodaysSale()
        console.log(9, JSON.stringify(sales))

        if (!sales || sales.sales.length === 0) {
            res.status(200).json({
                message: "No sales yet",
            })
            return
        }
        // let details = {}
        // let sumTotal = 0
        // for (var i = 0; i < sales.length; i++) {

        //     console.log(`ammount  ${sales[i].totalAmount}`)
        //     // sales[i].totalAmount = +sales[i].totalAmount
        //     sumTotal+=sales[i].totalAmount
        // }
        // details = {
        //     total: sumTotal
        // }
        return res.status(200).json({
            message: "Todays Sales record fetched successfully",
            // details,
            sales: sales
        })
    }
}