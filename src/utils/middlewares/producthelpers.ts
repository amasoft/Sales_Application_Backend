// import { Product } from './../../generated/prisma/index.d';
// import { upload } from "../../config/multer.js";
import { ProductRepository } from "../../modules/Product/product.repository";
import multer from "multer";
import { Request, Response, NextFunction } from "express";

const upload_d = multer().none(); // Parse form data but don't process file
const productRepo = new ProductRepository()
// import multer from "multer";
// import cloudinary from "../../config/cloudinary";// your Cloudinary config file
import { v2 as cloudinary } from "cloudinary";

import fs from "fs";

cloudinary.config({
  // cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  // api_key: process.env.CLOUDINARY_API_KEY,
  // api_secret: process.env.CLOUDINARY_API_SECRET,

  cloud_name: "dqtmkxnhz",
  api_key: "111224326832986",
  api_secret: "w7dUWGdwGVGfbHYyq2ybxF-mMKY",
});




// 1️⃣ Setup multer (for reading files from the request)
const storage = multer.diskStorage({}); // store file temporarily

export const ProductExist = async (req: Request, res: Response, next: NextFunction) => {

  console.log("Checking if product exists...", req.body);
  try {
    const product_code = req.body.productCodeNo;
    const productExist = await productRepo.findBYCodeNumber(product_code);

    if (productExist) {
      return res.json({
        status: 409,
        message: "Product  Already exist, check product name and code number",
      });
    }
    next();
  } catch (error: any) {
    console.log("ProductExist", error.mess);
    throw new Error("Error inserting user: " + error.message); // Ensure the error is thrown
  }
};

export const checkProductExist = async (req: Request, res: Response, next: NextFunction) => {

  console.log("Checking if product exists...", req.body);
  try {
    const product_code = req.body.productCodeNo;
    const productExist = await productRepo.findBYCodeNumber(product_code);
    console.log("ProductExist Result", JSON.stringify(productExist));

    if (!productExist) {
      return res.json({
        status: 409,
        message: "Product  Does Not Exist",
      });
    }

    (req as any).productQTY = productExist.quantity;
    (req as any).Product = productExist;

    next();
  } catch (error: any) {
    console.log("ProductExist", error.message);
    throw new Error("Error inserting user: " + error.message); // Ensure the error is thrown
  }
};
export const upload = multer({ storage }).single("image");

export const uploadImageMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  console.log("Uploaded file data:", req.file);

  if (!req.file) {
    // return res.status(400).json({ message: "No file uploaded" });
    return next()
  }
       
  try {
    const result = await cloudinary.uploader.upload(req.file.path, { folder: "products" });
    req.body.imageUrl = result.secure_url;

    fs.unlinkSync(req.file.path); // delete local file
    next();
  } catch (err) {
    console.log("Cloudinary:::" + JSON.stringify(err))
    return res.status(500).json({ message: "Cloudinary upload failed", error: (err as Error).message });
  }
};