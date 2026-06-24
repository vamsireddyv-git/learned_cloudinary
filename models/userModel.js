import mongoose from "mongoose";

const productsSchema =  new mongoose.Schema({
    name:{
        type : String,
        required : true
    },
    price:{
        type : Number,
        required : true,
    },
    category:{
        type : String,
        required : true
    },
    brand:{
        type : String,
        required : true
    },
    stock:{
        type : Number,
        required : true
    },
    image:{
        type : String,
        required : true
    },
    role:{
        type : String,
        enum:["user","admin"],
        default : "user"
    },
    createdBy:{
        type : mongoose.Schema.Types.ObjectId,
        ref:"users"
    }
})

export const Product = mongoose.model("products",productsSchema);