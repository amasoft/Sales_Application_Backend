
import { prisma } from "../../prisma"
export class TokenRepository {
    async create(data: any) {
        const token = await prisma.refreshToken.create({
            data
        })
        return token
    }



    async findByToken(token: string) {


        return prisma.refreshToken.findUnique({

            where: {
                token
            },

            include: {
                user: true
            }

        })

    }





    async delete(token: string) {


        return prisma.refreshToken.delete({

            where: {
                token
            }

        })

    }



    async deleteAll(userId: number) {


        return prisma.refreshToken.deleteMany({

            where: {
                userId
            }

        })

    }



}