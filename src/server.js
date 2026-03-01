import express from "express";
import dotenv from "dotenv"
import cors from "cors";
import documentRoutes from "./routes/documentRoutes.js";

const app= express();
dotenv.config();

app.use(express.json());
app.use(cors({
    origin :"http://localhost:5173",
}))
app.use("/api",documentRoutes)
const Port = process.env.PORT;
app.listen(Port, ()=>{
    console.log("App is currently running on Port : "+Port);
    // connectdb();
})