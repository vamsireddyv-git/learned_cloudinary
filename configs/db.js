import mongoose from "mongoose";

const connectDB = async () => {
    const MONGO_URI = "mongodb://localhost:27017/UserData";
    try{
        await mongoose.connect(MONGO_URI);
        console.log("Data Base Connected")
    }catch(err){
        console.log(err.message);
    }
}
export default connectDB;