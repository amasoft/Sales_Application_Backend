import { SummaryController } from './Summary.controller';
import Router from "express";
import { checkSalesExist } from "../../utils/middlewares/salesHelpers";
const summaryRouter = Router();
summaryRouter.get('/', SummaryController.getTodaysSales)

export default summaryRouter