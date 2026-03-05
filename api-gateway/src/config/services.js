import dotenv from "dotenv";
dotenv.config();


export const SERVICES={
    USER_SERVICE:process.env.USER_SERVICE_URL,
    PRODUCT_SERVICE:process.env.PRODUCT_SERVICE_URL
};