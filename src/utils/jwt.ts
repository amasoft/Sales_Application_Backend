import jwt from "jsonwebtoken";
import { JwtPayload } from "../types/express";

export const generateAccessToken = (
    payload: any
) => {
    return jwt.sign(payload, process.env.JWT_ACCESS_SECRET!, {
        // expiresIn: "10m"
        expiresIn: "40m"
    }
    )
}




export const generateRefreshToken = (
    payload: any
) => {
    return jwt.sign(
        payload,
        process.env.JWT_REFRESH_SECRET!,
        {
            expiresIn: "7d"
        }
    )
}


export const verifyAccessToken = (token: string): JwtPayload => {
    return jwt.verify(token, process.env.JWT_ACCESS_SECRET!) as JwtPayload
}


export const verifyRefreshToken = (token: string) => {
    return jwt.verify(token, process.env.JWT_REFRESH_SECRET!)

}