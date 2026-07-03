import express from "express";
import dotenv from "dotenv";
const app = express();
import userRouter from "./route/user_route.js";
import connectDb from "./config/db.js";
dotenv.config();

app.use(express.json());

app.use("/api/user",userRouter);

app.get("/",(req,res)=>{
    console.log("Request received");
})

app.listen(process.env.PORT,()=>{
    connectDb();
    console.log(`Server is running on port ${process.env.PORT}`);
});