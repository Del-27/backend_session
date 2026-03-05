
import { createProxyMiddleware } from 'http-proxy-middleware';
import { SERVICES } from "../config/services.js";



const userProxy=createProxyMiddleware({
    target:SERVICES.USER_SERVICE,
    changeOrigin:true,
    ignorePath:false,
    pathRewrite:{
        "^/":"/api/v1/users/"
    }
    
});

export default  userProxy;