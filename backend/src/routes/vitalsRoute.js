import express from "express";
import { AuthMiddleware } from "../midleware/auth.js";
import { createVitals, getVitals } from "../controller/vitalsController.js";

const router = express.Router();


router.post("/addVitals", AuthMiddleware, createVitals );

router.get("/getVitals", AuthMiddleware, getVitals );


export default router;