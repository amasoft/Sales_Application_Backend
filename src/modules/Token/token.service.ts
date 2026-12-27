// import { refreshToken } from './../Admin/auth.controller';
import jwt from "jsonwebtoken";

// import { generateAccessToken } from "../../../utils/token";
import { TokenRepository } from "./token.repository";
import { generateAccessToken, generateRefreshToken } from "../../utils/jwt";
import { AuthService } from "../Admin/auth.service";

export class TokenService {


    private refreshTokenRepository;
private authService;

    constructor() {

        this.refreshTokenRepository =
            new TokenRepository();
            this.authService=new AuthService()

    }



    async refreshAccessToken(token: string) {
        const storedToken = await this.refreshTokenRepository.findByToken(token);
        
        if (!storedToken) {
            throw new Error(
                "Refresh token not found"
            );

        }

        if (storedToken.expiresAt < new Date()) {
            await this.refreshTokenRepository.delete(token);
            
            throw new Error(
                "Refresh token expired"
            );
            
        }
        console.log('storedToken'+storedToken)

        const payload: any = jwt.verify(token, process.env.JWT_REFRESH_SECRET!);
// console.log('payload'+payload)
        // const user = await prisma.user.findUnique({ where: { id: payload.id } });
        const user=await this.authService.findUserByID(payload.id)



        if (!user) {

            throw new Error(
                "User not found"
            );

        }

        const accessToken =
            generateAccessToken(user);
const refreshToken=generateRefreshToken(user)


        return {
            accessToken,
            refreshToken,
            user
        };


    }



}