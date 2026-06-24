import express from 'express';
import upload from '../middleware/uploadMiddleware.js';
import { uploadImage } from '../controllers/userController.js';

const uploadRoute = express.Router();

uploadRoute.post("/upload",upload.single("image"),uploadImage)

export default uploadRoute;