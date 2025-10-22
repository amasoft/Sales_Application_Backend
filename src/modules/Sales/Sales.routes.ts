import Router from "express";
import { SalesController } from "./Sales.controller";
import { checkSalesExist } from "../../utils/middlewares/salesHelpers";
const salesRouter = Router();

salesRouter.post('/',SalesController.addSales)
salesRouter.get('/:saleID',SalesController.getSale)
salesRouter.get('/',SalesController.getSales)
salesRouter.delete('/soft/:saleID',checkSalesExist,SalesController.softDeleteSale)
salesRouter.delete('/permanent/:saleID',checkSalesExist,  SalesController.permanentDeleteSale)
export default salesRouter