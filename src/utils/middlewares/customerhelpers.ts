import { CustomerService } from './../../modules/Customer/customer.service';
import { Request, Response, NextFunction } from "express";
import { AuthService } from "../../modules/Admin/auth.service";

import { verifyAccessToken } from "../jwt";
const customerService = new CustomerService()

export const isCustomerExist = async (req: Request, res: Response, next: NextFunction) => {

    console.log("Checking if customer  exists...", req.params.saleID);
    try {
        const user_email = req.body.phone
        const user = await customerService.findUserByPhoneNumber(user_email)

        if (user) {
            var data = {
                status: 409,
                message: "This Customer Already Exist"
            }
            res.status(400)
                .json(data);
return
            
        }
        next();
    } catch (error: any) {
        console.log("Customer Middleware", error.message);
        throw new Error("Error Customer Middleware : " + error.message); // Ensure the error is thrown
    }
};

// export const checkUser = async (req: Request, res: Response, next: NextFunction) => {

//     try {
//         const user_email = req.body.email
//         const user = await customerService.findUserByEmail(user_email)

//         if (user) {
//             return res.json({
//                 status: 409,
//                 message: "This Email Already Exist",
//             });
//         }
//         next();

//     } catch (error: any) {
//         console.log("SalesExist", error.message);
//         throw new Error("Error checking Sales : " + error.message); // Ensure the error is thrown
//     }
// };



export const authenticate = (req: Request, res: Response, next: NextFunction) => {
    try {
        const header = req.headers.authorization;
        if (!header) {
            return res.status(401).json({ message: "No token" })
        }

        const token = header.split(" ")[1];

        const user = verifyAccessToken(token);
        console.log(`user:::${JSON.stringify(user)}`)
        req.user = user;
        next();

    } catch (e) {
        res.status(401)
            .json({
                message: "Unauthorized"+ JSON.stringify(e)
            })

    }
}

export const authorize = (...roles:string[]) => {

return (req: Request, res: Response, next: NextFunction)=>{


const user = req.user;
console.log('authorize'+JSON.stringify(user))

if(!user){
 return res.status(401).json({
  message:"Unauthorized"
 })
}


if(!roles.includes(user.role)){
 return res.status(403).json({
//  message:"Forbidden"
 message:"Your are not authorize to perform this operation Contact Admin"
 })
}


next();

}

}