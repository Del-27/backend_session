import multer from "multer";
import {v4 as uuidv4} from "uuid";
import {Request} from "express";

const storage=multer.diskStorage({
    destination:(req,res,cb)=>{

        cb(null,"uploads/");
    },
    filename:(req,file,cb)=>{
        const ext=file.originalname.split(".")[1]; //image.png
        cb(null,uuidv4()+"."+ext);
    },

});
const fileFilter=(req:Request,file:Express.Multer.File,cb:any)=>{
    if(file.mimetype==="image/png" || file.mimetype==="image/jpeg"){
        cb(null,true);
    }
    else{

        cb(new Error("Invalid file type, only images are allowed "),false);
    }
};
export const upload=multer({
    storage,
    fileFilter
});