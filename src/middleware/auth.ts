import jwt from 'jsonwebtoken';

import { Request,Response,NextFunction } from 'express';

export interface AuthRequest extends Request {
user?:any
}


export function authMiddleware(req:AuthRequest,res:Response,next:NextFunction){
    const token=req?.cookies?.token;

    if(!token) return res.status(400).json({message:'unauthorized'}) ;
    try{
        const decoded =jwt.verify(token,'supersecretkey') as any;
        req.user=decoded;
        next()
    }catch(err){
        return res.status(401).json({message:'Invalid token'})
    }
}