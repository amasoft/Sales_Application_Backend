import Router from "express";
const customerrouter = Router();
import { CustomerController } from "./customer.controller";
import multer from "multer";
const storage = multer.diskStorage({}); // store file temporarily
const upload = multer({ dest: "uploads/" }); // Temporary storage for uploaded filesconst productrouter = Router();


import { checkProductExist, ProductExist, uploadImageMiddleware } from "../../utils/middlewares/producthelpers";
import { isCustomerExist } from "../../utils/middlewares/customerhelpers";
customerrouter.post(
  "/",
  // ProductExist,
  isCustomerExist,
  CustomerController.addCustomer
);
// productrouter.get("/:productCodeNo", ProductController.getProductBYID)///
customerrouter.get("/", CustomerController.getCustomers)////
// // productrouter.put("/", upload.single("image"), checkProductExist, uploadImageMiddleware,
// productrouter.put("/",upload.single("image"), checkProductExist,
//   uploadImageMiddleware,
//   ProductController.updateProduct)
export default customerrouter