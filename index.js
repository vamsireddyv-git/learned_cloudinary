import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import connectDB from './configs/db.js';
import userRoutes from './routes/userRoutes.js'
import uploadRoute from './routes/uploadRoutes.js';
import { errorMiddleware } from './middleware/errorMiddleware.js';

connectDB();
const app = express();

app.use(express.json());

app.use('/user',userRoutes)
app.use(errorMiddleware)
app.use("/products",userRoutes)
app.use("/api",uploadRoute)

app.listen(7000,()=>{
    console.log("Server is running")
})