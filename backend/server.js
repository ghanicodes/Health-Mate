import express from "express";
import dotenv from "dotenv";
import connectDB from "./src/config/dataBase.js";
import userRoute from "./src/routes/userRoute.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import imageRoutes from "./src/routes/imageRoute.js";
import vitalsRoute from "./src/routes/vitalsRoute.js";


dotenv.config();
const app = express();
const port = process.env.PORT 

const frontendUrl =  process.env.FRONTEND_URL || "http://localhost:5173"

app.use(
  cors({
    origin: frontendUrl,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"]
  })
);



app.use(express.json());
app.use(cookieParser())
app.use('/user', userRoute);
app.use('/user', imageRoutes);
app.use('/user', vitalsRoute);


app.get('/', (req, res)=>{
    res.send("Backend Ready")
})

connectDB().then(() => {
    console.log("Database connected successfully");
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });

}).catch((err) => {
    console.log("Database connection failed", err);
});