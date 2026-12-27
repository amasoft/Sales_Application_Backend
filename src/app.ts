// import express from "express"
import express, { Application } from "express";
import * as Sentry from "@sentry/node";

import cookieParser from "cookie-parser";

import apiRouter from "./modules"

// const  app =express()

import cors from "cors";

const app: Application = express();

// ✅ Basic CORS setup (allow all origins)
// app.use(cors());
// Survivor2027@./    paswod facebook
// Survivor2028@./    paswod facebook
// Sentry error handler
Sentry.setupExpressErrorHandler(app);
app.use(cors({
  // origin: "http://localhost:3000",
  // origin: "http://localhost:3000",
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json())
  app.use(cookieParser());  // <-- must come before routes
app.use("/api/v1",apiRouter)
app.use("/test",()=>{console.log("WELCOME TO API ROUTES")})

export default app