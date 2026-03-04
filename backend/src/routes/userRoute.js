import express from "express";
import {dashboard, loginUser, logoutUser, registerUser} from "../controller/userController.js";
import { AuthMiddleware } from "../midleware/auth.js";

const router = express.Router();

router.post('/signup', registerUser);

router.post('/login', loginUser);

router.post('/logout', logoutUser);

router.get('/dashboard', AuthMiddleware , dashboard);


export default router   