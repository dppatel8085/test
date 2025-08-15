import { Request,Response } from "express"
import { AppDataSource } from "../config/data-source";
import { User } from "../entities/User";
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import { Session } from "../entities/Session";


export const register=async(req:Request,res:Response)=>{
    const {email,password}=req?.body;
    const userRepo=AppDataSource.getRepository(User);
    const exists=await userRepo.findOne({where:{email}});
    if(exists) return res.status(400).json({message:'email_already_exist'});
    const hashed=await bcrypt.hash(password,10);
    const user=userRepo.create({email,password:hashed})
    await userRepo.save(user);
}

export const login=async(req:Request,res:Response)=>{
    const{email,password}=req?.body;
    const userRepo=AppDataSource.getRepository(User);
    const sessionRepo=AppDataSource.getRepository(Session);

    const user=await userRepo.findOne({where:{email},relations:['sessions']});
    if(!user) return res.status(400).json({message:'invalid_crerdential'});

    const valid=await bcrypt.compare(password,user.password);
    if(!valid) return res.status(400).json({message:'invalid_crerdential'});

    await sessionRepo.delete({user:{id:user?.id}})
    const token=jwt.sign({id:user?.id,email:user?.email},'supersecretkey',{expiresIn:'1d'});
    const session=sessionRepo.create({token,user});
    await sessionRepo.save(session);
    res.cookie('token',token,{httpOnly:true,secure:false})
    res.json({message:'Logged in'})

}


export const logout=async(req:Request,res:Response)=>{
    const token=req.cookies?.token;
    if(token){
        const sessionRepo=AppDataSource.getRepository(Session);
        await sessionRepo.delete({token});
        res.clearCookie('token')
    }
    res.json({message:'Logged out'})
}