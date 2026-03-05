import express from 'express';
import helmet from "helmet";
import {httpLogger} from "./config/httpLogger.js"
import productRoutes from "./modules/product/product.routes.js";
import { rateLimit } from 'express-rate-limit'
import path from 'path';
import cors from "cors";

const limiter = rateLimit({
	windowMs: 5 * 60 * 1000, // 5 minutes
	limit: 5, // Limit each IP to 100 requests per `window` (here, per 15 minutes).
	standardHeaders: 'draft-8', // draft-6: `RateLimit-*` headers; draft-7 & draft-8: combined `RateLimit` header
	legacyHeaders: false, // Disable the `X-RateLimit-*` headers.
	ipv6Subnet: 56, // Set to 60 or 64 to be less aggressive, or 52 or 48 to be more aggressive
	// store: ... , // Redis, Memcached, etc. See below.
})

// Apply the rate limiting middleware to all requests.


const app = express();

app.use(limiter);
//helmet
app.use(helmet());
//logger
app.use(httpLogger);

app.use(express.json());
app.use(cors({
	origin:"http://localhost:5173",
	credentials:true
}));
app.use(express.urlencoded({extended:true}));
app.use("/uploads",express.static(path.join(process.cwd(),"uploads")));

app.use("/api/v1/products",productRoutes);

app.get("/health",(_,res)=>res.json({status:"OK"}));
export default app;
