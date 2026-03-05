import { uploadProductImage } from "./product.controller.js";
import { productRepository } from "./product.repository.js";
import {Product } from "./product.schema.js";
import {v4 as uuidv4} from "uuid";


export const  productService ={ 
    createProduct: (product: Product)=>{
        product.productId=uuidv4();
        return productRepository.create(product);
    },
    getAllProducts:()=>{
        return productRepository.getAll();
    },
    getProductById:(id:string)=>{
        return  productRepository.getById(id);
    },
    updateProduct:(id:string,product:any)=>{
        return productRepository.update(id,product);

    },
    
    deleteProduct:(id:string)=>{
        return productRepository.delete(id);
    },
    uploadProductImage:(path:string,id:string)=>{
        return productRepository.update(id,{productImage:path});
    }
    
};