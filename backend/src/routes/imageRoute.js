import express from "express";
import multer from "multer";
import { getUserFiles, uploadFile } from "../controller/imageController.js";
import { AuthMiddleware } from "../midleware/auth.js";

const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({ storage });


router.post("/upload", AuthMiddleware, upload.single("file"), uploadFile );

router.get("/get-file", AuthMiddleware, getUserFiles );


export default router;