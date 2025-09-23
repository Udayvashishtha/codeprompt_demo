import express, { urlencoded } from "express"
import cors from "cors" 
import dotenv from "dotenv";
import authrouter from "./ROUTES/authrouter.js";
import connectdb from "./DB/index.js";
import cookieParser from "cookie-parser";
dotenv.config({

    path:"./.env"
});
const app =express();
app.use(cookieParser());

connectdb();
app.use(
    cors({
      origin: process.env.origin,
      credentials: true,
    })
  );
app.use(express.json({
    limit:"16kb"
}))

app.use(express.urlencoded({
    limit:"16kb",
    extended:true
}))

app.use("/ai",authrouter)



const PORT= process.env.PORT || 9000;
app.listen(PORT, ()=>{console.log(`port is running at ${PORT}`)})
