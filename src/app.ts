import express from "express"
import apiRouter from "./modules"

const  app =express()
app.use(express.json())
app.use("/api/v1",apiRouter)
app.use("/test",()=>{console.log("WELCOME TO API ROUTES")})

export default app