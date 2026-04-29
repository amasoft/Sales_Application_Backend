import Router from "express";
const productrouter = Router();
import { ProductController } from "./product.controller";
import multer from "multer";
const storage = multer.diskStorage({}); // store file temporarily
const upload = multer({ dest: "uploads/" }); // Temporary storage for uploaded filesconst productrouter = Router();


import { checkProductExist, ProductExist, uploadImageMiddleware } from "../../utils/middlewares/producthelpers";
productrouter.post(
  "/",
  upload.single("image"),
  ProductExist,
  uploadImageMiddleware,
  ProductController.addProduct
);
productrouter.get("/:productCodeNo", ProductController.getProductBYID)///
productrouter.get("/", ProductController.getAllProducts)  ,////
// productrouter.put("/", upload.single("image"), checkProductExist, uploadImageMiddleware,
productrouter.put("/",upload.single("image"), checkProductExist,
  uploadImageMiddleware,
  ProductController.updateProduct)
export default productrouter