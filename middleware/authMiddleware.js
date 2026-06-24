import jwt from 'jsonwebtoken';
import { users } from '../models/User.js';

export const authMiddleWare = async (req , res , next) => {
    const token = req.headers.authorization.split(" ")[1];

    if(!token){
        res.status(401).json({
            message : "No token"
        })
    }
    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        const user = await users.findById(decoded.id);
        req.user = user;
        next();
    }catch(err){
        res.status(401).json({
            message : "Invalid Token",
        })
    }
}

export const checkRole = (req , res , next) => {
    if(req.user.role !== "admin"){
        return res.status(403).json({
            message : "Access Denied"
        })
    }
    next();
}