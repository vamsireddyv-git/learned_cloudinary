import { Router } from "express";
import express from 'express';
import { deleteProfile, getProducts, getProfile, loginUser, registerUser } from "../controllers/userController.js";
import { authMiddleWare , checkRole } from "../middleware/authMiddleware.js";
import { populate } from "dotenv";

const router = express.Router();

router.post("/register",registerUser);
router.post("/login",loginUser);
router.get('/profile',authMiddleWare,getProfile)
router.delete('/delete-user/:name',authMiddleWare,checkRole,deleteProfile)
router.get("/",getProducts)
router.post("/",authMiddleWare,populate)

export default router;