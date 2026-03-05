import {z} from "zod";


export const userSchema= z.object({
    userId:z.string(),
    name:z.string(),
    email:z.email(),
    password:z.string()
});


export const loginSchema=z.object({
    email:z.email(),
    password:z.string()
});

export const signupSchema=z.object({
    name:z.string(),
    email:z.string(),
    password:z.string(),
    confirmPassword:z.string().refine((data:any)=>data.password===data.confirmPassword,{
        message:"Passwords do not match"
    })
});

export type UserSchema=z.infer<typeof userSchema>;
export type LoginSchema=z.infer<typeof loginSchema>;
export type SignupSchema=z.infer<typeof signupSchema>;