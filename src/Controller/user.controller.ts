import {Request,Response} from 'express'
import prisma from '../DB/prisma.config';

const Register=async (req:Request,res:Response)=>{
    if (!req.body) {
        return res.status(400).json({error: 'Request body is required. Please send JSON with Content-Type: application/json'});
    }
    const {name,email,password}=req.body;
    if(password.length<8){
        return res.status(400).json({error: 'Password must be at least 8 characters long'});
    }
    if (!name || !email || !password) {
        return res.status(400).json({error: 'name, email, and password are required'});
    }
    const findUser=await prisma.user.findUnique({
        where:{
            email
        }
    });
    if(findUser){
        return res.status(400).json({error:"User already exists"});
    }
    const user=await prisma.user.create({
        data:{
            name,
            email,
            password
        }
    });

    res.status(200).json({
        message:"user created successfully",
        ...user
    });
}


export default Register
