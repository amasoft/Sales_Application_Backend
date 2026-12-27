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


      //             var data={
      //     ...result,cashier:result
      // }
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

  //     static async getSales(req: Request, res: Response) {
  //         try {


  //             const sales = await salesService.getSales()

  //             if (!sales) {
  //                 return res.status(201).json({
  //                     status: 200,
  //                     message: "No sales  ",
  //                 });

  //             }
  //             console.log("createdProduct", JSON.stringify(sales));
  // const updatedSales = sales.map((sale) => ({
  //                 ...sale,
  //                 quantity: sale.items.reduce(
  //                     (total, item) => total + item.quantity,
  //                     0
  //                 ),
  //             }));
  //             res.status(201).json({
  //                 status: 200,
  //                 count: sales.length,
  //                 message: "Product fetched  successfully",
  //                 sales: updatedSales
  //             });
  //         } catch (error: any) {
  //             // console.log("error patr", JSON.stringify(error));
  //             res.status(500).json({ error: error.message });
  //         }


  //     }

  static async getSales(req: Request, res: Response) {
    try {
      console.log(`getSales Recieved User:::${JSON.stringify(req.user)}`)

      const user = req.user;

    console.log(`getSales Received User:::${JSON.stringify(user)}`);

    if (!user) {
      return res.status(401).json({
        message: "Unauthorized. Please log in.",
      });
    }

    const { id, role } = user;
      const sales = await salesService.getSales(id);

      if (!sales || sales.length === 0) {
        return res.status(200).json({
          status: 200,
          message: "No sales found",
          sales: [],
        });
      }

      const formattedSales = sales.map((sale) => {
        console.log(`SALESSS:::${JSON.stringify(sale)}`)
        const totalQuantity = sale.items.reduce(
          (total, item) => total + item.quantity,
          0
        );

        return {
          saleDetails: {
            saleId: sale.id,
            invoiceNo: sale.invoiceNo,
            date: sale.date,
            status: sale.status,
            createdAt: sale.createdAt,
          },

          customerDetails: {
            customerName: sale.customerName,
          },

          paymentDetails: {
            paymentMethod: sale.paymentMethod,
            totalAmount: sale.totalAmount,
          },

          createdBy: {
            name: `${sale.createdBy?.surname } ${sale.createdBy?.firstName }`,
          },

          meta: {
            totalQuantity,
            totalItems: sale.items.length,
          },

          items: sale.items.map((item) => ({
            
            
            itemDetails: {
              itemId: item.id,
              quantity: item.quantity,
              unitPrice: item.unitPrice,
              subtotal: item.subtotal,
              sellingPrice:item.sellingPrice
            },

            productDetails: {
              productId: item.product?.id,
              name: item.product?.name,
              price: item.product?.price,
              productCodeNo: item.product?.productCodeNo,
            },
          })),
        };
      });

      return res.status(200).json({
        status: 200,
        count: formattedSales.length,
        message: "Sales fetched successfully",
        sales: formattedSales,
      });

    } catch (error: any) {
      return res.status(500).json({
        status: 500,
        error: error.message,
      });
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
      const isSales = await salesService.getSale(sale_id)

      if (!isSales) {
        return res.status(201).json({
          status: 200,
          message: "No sales  ",
        });

      }
      
      // check if  item is already deleted (soft)
      if (isSales.isDeleted) {
        res.status(200).json({
          status: 200,
          message: "Product Already Deleted",
        });
        return
      }
      const sales = await salesService.softDeleteSale(sale_id)
      res.status(200).json({
        status: 200,
        message: "Product Deleted  Successfully",
        product: sales
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }


  }
}