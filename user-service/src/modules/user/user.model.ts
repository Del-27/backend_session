import mongoose from "mongoose";



const userSchema= new mongoose.Schema({
    userId:{
        type:String,
        required:true,
        unique:true,
        index:true
    },
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        index:true
    },
    password:{
        type:String,
        required:true
    }
},{
    timestamps:true
});

const UserModel=mongoose.model("user",userSchema);
export default UserModel;