import express from "express"
import cors from "cors"
import dotenv from "dotenv"

import reportsRoutes from "./routes/reports.routes.js"
import authRoutes from "./routes/auth.routes.js"

dotenv.config()

const app = express()

/*
============================
GLOBAL MIDDLEWARES
============================
*/

app.use(cors())
app.use(express.json())

/*
============================
HEALTH CHECK
============================
*/

app.get("/", (req,res)=>{

  res.json({
    name:"Plastik Alert API",
    status:"running"
  })

})

/*
============================
API ROUTES
============================
*/

app.use("/auth",authRoutes)
app.use("/reports",reportsRoutes)

/*
============================
404 HANDLER
============================
*/

app.use((req,res)=>{

  res.status(404).json({
    error:"Route not found"
  })

})

/*
============================
SERVER
============================
*/

const PORT = process.env.PORT || 5000

app.listen(PORT,()=>{

  console.log(`🚀 Plastik Alert API running on port ${PORT}`)

})