import { createProductSchema,Product } from "./product.schema.js";
import {productService} from "./product.service.js";
import { Request,Response } from "express";


export const createProduct= async (req:Request,res:Response)=>{
    try{
       const product=createProductSchema.parse(req.body);
       const result= await productService.createProduct(product as Product);
       return res.status(201).json({message:"Product created  Successfully",product:result});
    }catch(e){
       return res.status(400).json({message:"invalid request",error:e});
    }
};

export const getAllProducts=async (_:Request,res:Response)=>{
    try{
       const products= await productService.getAllProducts();
       return res.status(200).json({products});
    }
    catch(e){
       return res.status(500).json({message:"Internal server error",error:e});
    }
}
export const getProductById=async (req:Request,res:Response)=>{
    try{
        const product= await productService.getProductById(String(req.params.id));
        if(!product){
            return res.status(404).json({message:"Product not found"});
        }
        return res.status(200).json({product});

    }catch(e){
       return res.status(500).json({message:"Internal server error",error:e});
    }
}

export const updateProduct=async (req:Request,res:Response)=>{
    try{
        const product=createProductSchema.parse(req.body);
        const result= await productService.updateProduct(String(req.params.id),product as Product);
        if(!result){
            return res.status(404).json({message:"Product not found"});
        }
        return res.status(200).json({mesage:"Product Updated Successfully",product:result});

    }
    catch(e){
       return res.status(400).json({message:"Inavlid request",error:e});
    }
}
export const deleteProduct=async (req:Request,res:Response)=>{
    try{
      const result= await productService.deleteProduct(String(req.params.id));
      if(!result){
        return res.status(404).json({message:"Product not found"});

      }
      return res.status(200).json({message:"Product deleted Successfully",product:result});
    }
    catch(e){
        return res.status(500).json({message:"Internal server error",error:e});


    }
}

export const uploadProductImage= async(req:Request,res:Response)=>{
    try{
        const file=req.file;
        if(!file){
            return res.status(400).json({message: "No File Uploaded"});
        }

       const result=await productService.uploadProductImage(file.path,req.body.id);
       return res.status(200).json(result);
    }
    catch(e){
       return res.status(500).json({message:" error uploading image",error:e});
    }
}