import mongoose from "mongoose";

import {env } from "./config/env.js"

import logger from "./config/logger.js";

export const connectDB=async()=>{
    try{
        await mongoose.connect(env.DATABASE_URL);
        logger.info("Database  connected succesfully");
    }
    catch(e){
        logger.fatal({e}, "Failed to connect");
        process.exit(1);
    }
}