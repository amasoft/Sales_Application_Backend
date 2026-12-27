import { Request, Response, NextFunction } from "express";
import { Logger } from "../../utils/logger";
import { AuthService } from "./auth.service";
import { TokenService } from "../Token/token.service";
const authService = new AuthService()
const tokenService = new TokenService()
const logger = new Logger({
    context: "Auth Service"
});

export class AuthController {

    static async registerUser(req: Request, res: Response) {

        console.log('welcome to Admin Management Controller')
        logger.info(`Registration requested for ${req.body.email}`)
        try {


            const user =
                await authService.register(
                    req.body
                );

            res.status(201).json({ message: "Account created", user });
        } catch (error: any) {
            res.status(400)
                .json({ message: error.message });


        }

    }
    static async login(req: Request, res: Response) {

        logger.info(JSON.stringify(req.body))
        try {
            const userEmail = req.body.email
            const userPassword = req.body.password

            const user =
                await authService.login(userEmail, userPassword);
            res.cookie(
                "refreshToken",
                user.refreshToken,
                {
                    httpOnly: true,
                    secure: false,
                    sameSite: "strict",
                    maxAge: 7 * 24 * 60 * 60 * 1000
                }
            );
            res.status(200).json({ message: "Login succesfull!", user });
        } catch (error: any) {
            console.log(`login error:::`)
            var data = {
                message: error.message
            }
            res.status(400)
                .json(data);


        }

    }

    static async refreshToken(req: Request, res: Response) {
        try {

            const token = req.cookies.refreshToken;
            console.log("cokkies token " + token)

            if (!token) {
                return res.status(401)
                    .json({
                        message: "No refresh token"
                    })
            }
            const result =await tokenService.refreshAccessToken(token);



            return res.json(result);

        } catch (error: any) {
            res.status(400)
                .json({ message: error.message });

        }
    }
}
// import jwt from "jsonwebtoken";


// export const refreshToken = async (
//     req: Request,
//     res: Response
// ) => {

//     try {

//         const token = req.cookies.refreshToken;


//         if (!token) {
//             return res.status(401)
//                 .json({
//                     message: "No refresh token"
//                 })
//         }


//         const storedToken = await prisma.refreshToken.findUnique({
//             where: {
//                 token
//             }
//         });


//         if (!storedToken) {
//             return res.status(403)
//                 .json({
//                     message: "Invalid refresh token"
//                 })
//         }



//         const payload: any = jwt.verify(
//             token,
//             process.env.REFRESH_TOKEN_SECRET!
//         );


//         const user = await prisma.user.findUnique({
//             where: {
//                 id: payload.id
//             }
//         });


//         if (!user) {
//             return res.status(404)
//                 .json({
//                     message: "User not found"
//                 })
//         }



//         const newAccessToken = generateAccessToken(user);



//         res.json({
//             accessToken: newAccessToken
//         });



//     } catch (error) {

//         return res.status(403)
//             .json({
//                 message: "Refresh token expired"
//             })

//     }

// }
