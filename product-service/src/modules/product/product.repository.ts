import { Product } from "./product.schema.js";
import ProductModel from "./product.model.js";




export const productRepository = {
create: (product: Product) => {

return  ProductModel.create(product);
},
getAll: () => {
return ProductModel.find();
},
getById: (id: string) => {
return ProductModel.findOne({productId:id});
},
update: (id:string, product: Partial<Product>) => {
return ProductModel.updateOne({productId:id},product);
},
delete: (id: string) => {
return ProductModel.deleteOne({productId:id});
}
};