import UserModel from "./user.model.js";
import { UserSchema } from "./user.schema.js";


export const userRepository ={
    createUser: (userData:UserSchema)=>{
        return UserModel.create(userData);

    },
    findUserByEmail:(email:string)=>{
        return UserModel.findOne({email});
    
    },
    findUserById:(id:string)=>{
        return UserModel.findOne({userId:id});
    },
    updateUser:(id:string,userData:Omit<UserSchema,"userId">)=>{
        return UserModel.findOneAndUpdate({userId:id},userData,{new:true});
    },
    deleteUser:(id:string)=>{
        return UserModel.findOneAndDelete({userId:id});
    },
    getAllUsers:()=>{
        return UserModel.find();
    }

};
