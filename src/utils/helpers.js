import jwt from "jsonwebtoken";

export const createToken = (id) => {
  return jwt.sign({ id }, "welcome to new era ", {});
};
