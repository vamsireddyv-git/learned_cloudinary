import {Product} from '../models/userModel.js'
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import cloudinary from '../configs/cloudinary.js'

export const registerUser = async( req ,res,next) =>{
    try{
    const { name , email , password} = req.body;
    const hashedPassword = await bcrypt.hash(password,10);
    const product = await Product.create({
        name,
        email,
        password : hashedPassword
    })
    res.status(201).json({
        message : "User registered Successfully",
        user
    })
    }catch(err){
        next(err);
    }
}

export const loginUser = async (req , res) => {
    const {email , password} = req.body;
    const user = await Product.findOne({email});

    if(!user){
        res.status(404).json({
            message : "User not found"
        })
    }
    const isPasswordMatched = await bcrypt.compare(password, user.password);

    if(!isPasswordMatched){
        res.status(401).json({
            message : "Invalid Password"
        })
    }
    const token = jwt.sign(
        {
            id : user._id,
            email: user.email,
            role : user.role
        },
        process.env.JWT_SECRET,
        {expiresIn : "7d"}
    )
    
    res.status(200).json({
        message : "User logged in Successfully",
        token
    })
}

export const getProfile = async (req ,res) => {
    res.json({
        message : "welcome",
        user : req.user
    })
}

export const deleteProfile = async (req , res) => {
    const name = req.params.name;
    const user = await User.deleteOne({name})
    res.send({
        message : "user deleted successfully"
    })

}

export const uploadImage = async (req , res) => {
    try {
        const result = await cloudinary.uploader.upload(req.file.path);
        const product = await Product.create({
            name : req.body.name,
            price : req.body.price,
            category : req.body.category,
            brand : req.body.brand,
            stock : req.body.stock,
            image : result.secure_url,
        })
        res.status(201).json({
            message : "Product created",
            product
        })
    } catch (error) {
        res.send(error.message)
    }
}


export const getProducts = async (req,res,next) =>{
    const brand = req.query.brand || "";
    const category = req.query.category;
    const querySort = req.query.sort;
    const page = Number(req.query.page) || 1;
    let sort = {}; 
    if(querySort === "low"){
        sort.price = 1;
    }
    if(querySort === "high"){
        sort.price = -1;
    }
    const limit = 5;
    const skip = (page -1) * limit;
    const filter =  {
        brand:{
            $regex : brand,
            $options : "i"
        }
    };
    if(category){
        filter.category = {
            $regex : category,
            $options : "i"
        }
    }
    try{
        const products = await Product.find(filter).skip(skip).limit(limit).sort(sort);
        if(products.lenght <= 0){
            res.send("No products availble right now")
        }
        res.status(200).json({
            message : "Products fetched successfully",
            page,
            products
        })
    }catch(err){
        next(err);
    }
}

export const populate = async (req , res , next) =>{
    try{
        const product = await Product.create({            
           name : "iPhone 17 pro max",
           price : 12334,
           category : "Mobiles",
           brand : "Apple",
           stock : 145,
           image : "https://picsum.photos/300?random=1",
           createdBy : req.user.id
        })
        res.status(201).json({
            message : "Product added successfully",
            product
        })
    }catch(err){
        next(err)
    }
}

