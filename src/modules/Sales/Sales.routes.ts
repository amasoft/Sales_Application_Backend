import { authenticate, authorize } from './../../utils/middlewares/authmiddleware';
import Router from "express";
import { SalesController } from "./Sales.controller";
import { checkSalesExist } from "../../utils/middlewares/salesHelpers";
const salesRouter = Router();

salesRouter.post('/',authenticate,authorize("ADMIN","SALES_GIRL"),SalesController.addSales)
// salesRouter.post('/',authenticate,SalesController.addSales)
salesRouter.get('/:saleID',authenticate,authorize("ADMIN","SALES_GIRL"),SalesController.getSale)
// salesRouter.get('/',authenticate,authorize("ADMIN"),SalesController.getSales)
salesRouter.get('/',authenticate,authorize("ADMIN","SALES_GIRL"),SalesController.getSales)
salesRouter.delete('/soft/:saleID',authenticate,authorize("ADMIN"),checkSalesExist,SalesController.softDeleteSale)
salesRouter.delete('/permanent/:saleID',authenticate,authorize("ADMIN"),checkSalesExist,  SalesController.permanentDeleteSale)
export default salesRouter


  // "scripts": {
  //   "test": "echo \"Error: no test specified\" && exit 1",
  //   "dev": "ts-node-dev --respawn src/server.ts",
  //   "runstart": "nodemon src/server.ts",
  //   "prisma_studio": "npx prisma studio",
  //   "build": "tsc",
  //   "start": "npm run build && node dist/server.js",
  //   "postinstall": "prisma generate",
  //   "prisma": "prisma",
  //   "worker": "yarn ts-node src/Queue/emailWorker.ts"
  // },