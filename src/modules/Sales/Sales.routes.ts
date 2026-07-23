import { authenticate } from './../../utils/middlewares/authmiddleware';
import Router from "express";
import { SalesController } from "./Sales.controller";
import { checkSalesExist } from "../../utils/middlewares/salesHelpers";
const salesRouter = Router();

salesRouter.post('/',authenticate,SalesController.addSales)
salesRouter.get('/:saleID',authenticate,SalesController.getSale)
salesRouter.get('/',authenticate,SalesController.getSales)
salesRouter.delete('/soft/:saleID',authenticate,checkSalesExist,SalesController.softDeleteSale)
salesRouter.delete('/permanent/:saleID',checkSalesExist,  SalesController.permanentDeleteSale)
export default salesRouter