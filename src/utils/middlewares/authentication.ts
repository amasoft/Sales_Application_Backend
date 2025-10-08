import { getUserByEmail, isUserExist } from "../../models/usermodel.js";
import jwt from "jsonwebtoken";
export const UserExist = async (req, res, next) => {
  const email = req.body.email;
  const userExist = await isUserExist(email);
  if (userExist) {
    return res.json({
      status: 409,
      message: "user Already exist",
    });
  }
  next();
};

export const protect_route = async (req, res, next) => {
  let token = "";
  if (req.headers.authorization) {
    token = req.headers.authorization.split(" ")[1];
  } else {
    return res.status(401).json({
      message: "provide token",
    });
  }
  console.log(2, JSON.stringify(req.headers.authorization.split(" ")[1]));
  if (!token) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }
  try {
    const decode = jwt.verify(token, "welcome to new era ");
    req.id = decode.id;
    next();
    console.log("infor", decode);
  } catch (error) {
    return res.status(401).json({
      message: error.message,
    });
  }
};

export const admin_protect_route = async (req, res, next) => {
  let token = "";
  if (req.headers.authorization) {
    token = req.headers.authorization.split(" ")[1];
  } else {
    return res.status(401).json({
      message: "provide token",
    });
  }
  if (!token) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }
  try {
    const decode = jwt.verify(token, "welcome to new era ");
    req.id = decode.id;
    const getadmin = await getUserByEmail(req.id);
    req.name = getadmin[0].name;
    req.email = getadmin[0].email;
    console.log("FROM ADMIN+++" + JSON.stringify(getadmin));
    if (getadmin[0].role == "manager") {
      next();
      return;
    }
    return res.status(401).json({
      message: "Unauthorized Access manager Only",
    });
  } catch (error) {
    return res.status(401).json({
      message: error.message,
    });
  }
};
