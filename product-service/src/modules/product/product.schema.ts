import {z} from "zod";

export const createProductSchema=z.object({

    productName:z.string().min(3,"Product name must be at least 3 characters"),
    productPrice:z.number().min(100,"Price must be atleast 100"),
    productSalePrice:z.number().min(100,"Sale Price must be atleast 100"),
    productImage:z.string().url("Invalid Url"),
    productStock:z.number().min(0,"Stock must be at least 0"),
    rating:z.number().min(0,"Rating must be atleast 0").max(5,"Rating must be at most 5"),

});

export type Product={productId:string} & z.infer<typeof createProductSchema>;