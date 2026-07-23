import Router from "express";
import { AuthController } from "./auth.controller";
import { checkUser, isUserExist } from "../../utils/middlewares/authmiddleware";
const authrouter = Router();

authrouter.post(
  "/register",
  checkUser,
  AuthController.registerUser
);
authrouter.post(
  "/login",isUserExist,
  AuthController.login
);
authrouter.post(
  "/refreshtoken",
  AuthController.refreshToken
);
export default authrouter