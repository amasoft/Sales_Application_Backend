import { registerAdminDto } from "../../DTOS/AdminDTOS/registerAdmin.dto";
import { comparePassword, hashPassword } from "../../utils/helpers";
import { generateAccessToken, generateRefreshToken } from "../../utils/jwt";
import { Logger } from "../../utils/logger";
const logger = new Logger({
    context: "Auth Service"
});

import { AuthRepository } from "./auth.repository";
import { TokenRepository } from "../Token/token.repository";
export class AuthService {

    private authRepository;
    private tokenRepository;
    constructor() {
        this.authRepository = new AuthRepository()
        this.tokenRepository=new TokenRepository()
    }


    async register(data: any) {
        const dto: registerAdminDto = {
            email: data.email,
            surname: data.surname,
            firstName: data.firstName,
            password: await hashPassword(data.password),
            mobileNumber: data.mobileNumber,
            profile_picture: data.profile_picture,
        };
        const user = this.authRepository.create({ ...dto, role: "SALES_GIRL" });


        return user
    }


    async login(email: string, password: string) {
        const user =
            await this.authRepository.findUserByEmail(email);
        if (!user) {
            throw new Error(
                // "Invalid credentials"
                "Incorrect Username/password "

            );

        }
        const valid = await comparePassword(password, user.password);
        if (!valid) {
            throw new Error(
                // "Invalid credentials"
                "Incorrect Username/password "
            )
        }
        
        const accessToken = generateAccessToken({ id: user.id, role: user.role,name:user.firstName });
        logger.info(`accessToken ` + accessToken)
        
        const refreshToken =
            generateRefreshToken({ id: user.id });

        logger.info(`refreshToken ` + refreshToken)





        await this.tokenRepository.create({
            token: refreshToken,
            userId: user.id,
            expiresAt:
                new Date(
                    Date.now() + 7 * 24 * 60 * 60 * 1000
                )

        });





        return {


            accessToken,

            refreshToken,


            user: {

                id: user.id,

                email: user.email,
                name:user.firstName,
                role: user.role

            }


        }





    }
    async findUserByEmail(email: string) {
        console.log(`findby iD service ${email}`)

        const user = await this.authRepository.findUserByEmail(email);
        return user
    }
     async findUserByID(id: number) {
        console.log(`findby iD service ${id}`)

        const user = await this.authRepository.findUserByID(id);
        return user
    }
}
