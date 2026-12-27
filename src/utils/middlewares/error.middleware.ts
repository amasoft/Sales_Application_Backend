import {
Request,
Response,
NextFunction
} from "express";

import * as Sentry from "@sentry/node";


export const errorHandler = (

err:any,
req:Request,
res:Response,
next:NextFunction

)=>{


// Send error to Sentry

Sentry.captureException(err);



res.status(500).json({

message:"Internal server error"

});


};