import mongoose from "mongoose";

const productSchema=new mongoose.Schema({
    productId:{
        type: String,
        required:true,
        unique:true
    },
    productName: {
        type:String,
        required:true
    },
    productPrice:{
        type:Number,
        required:true
    },
    productSalePrice:{
        type:Number,
        default:0
    },
    productImage:{
        type:String,
        required:true
    },
    productStock:{
        type:Number,
        required:true
    },
    rating:{
        type:Number,
        default:0
    }
},
{timestamps:true});

const Product=mongoose.model("product",productSchema);
export default Product;