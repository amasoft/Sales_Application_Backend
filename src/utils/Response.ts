import { Response as ExpressResponse } from "express";

export const STATUS = {

    CREATED_STATUS: 201,
    UNAUTHORIZED: 401,
    OK: 200
}

export function sucessResponse(message: string, statusCode: number, res: ExpressResponse,
    data: Record<string, any> = {}
) {
    return res.status(statusCode).json({
        message:message,
        ...data
    });
}

export function sendWarningResponse(message: string, statusCode: number, res: ExpressResponse,

) {
    return res.status(statusCode).json({
        message,

    });
}

class  responsecClass{
Constructor(){
    
}
}