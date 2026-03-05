import express from "express";
import cors from "cors";
import { httpLogger } from "./middleware/httpLogger.middleware.js";
import { limiter } from "./middleware/limit.middleware.js";
import userProxy from "./routes/userProxy.js";
import productProxy from "./routes/productProxy.js"

const app=express();

app.use(cors());
//app.use(express.json());

app.use(httpLogger);
app.use(limiter);


app.get("/",(req,res)=>res.json({status:"API Gateway is running"}));

app.use("/api/v1/users",userProxy);
app.use("/api/v1/products/",productProxy);

const PORT= process.env.PORT || 5000;
app.listen(PORT,(req,res)=>{
    console.log(`Server is running on http://localhost:${PORT}`);
});
