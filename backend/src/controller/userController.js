import { validateLogin, validateSignup } from "../lib/utils.js";
import User from "../model/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";


dotenv.config();
// Signup User 
const registerUser = async (req, res)=>{
try {

    validateSignup(req)
    
    const { userName, email, password, phone } = req.body;
    
    const user = await User.findOne({ email });

        if (user) {
            throw new Error("User already exists with this email");
        }
      
        const hashpassword = await bcrypt.hash(password, 10);

      const newUser = await User.create({
        userName,
        email,
        password: hashpassword,
        phone
      })
      
      
     res.status(201).send({ message: "User created successfully", user: newUser });

} catch (error) {
    console.log("User Register Error :" , error.message);
    res.status(500).json({
        message: "User Register Error",
        error: error.message
    })
    
}
}



// Login User 
const loginUser = async (req, res) => {
      try {
          
          validateLogin(req);

          const { email, password } = req.body;


         const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized Access"
            })
        }


        const isPasswordMatch = await bcrypt.compare(password, user.password);

        if (!isPasswordMatch) {      
            return res.status(402).json({
                success: false,
                message: "Incorrect Password"
            });
        }
        
        const token = jwt.sign({id: user._id}, process.env.SECRET_KEY, {expiresIn: '7d'}) 
    
        res.cookie("token", token,{
              httpOnly: true,
        }
        )

        return res.status(200).json({
            success: true,
            message: `Welcome Back ${user.userName}`,
            user
        })
         
      } catch (error) {
        console.log("Login Error :",error.message);
        
        return res.status(500).json({
            success: false,
            message: error.message
        })       
      }
}


// Logout User 
const logoutUser = async (req, res) => {

      res.clearCookie("token", {
      httpOnly: true
    });

    return res.status(200).json({
    success: true,
    message: "Logout successfully"
    }) 

}

// Dashboard 
const dashboard = async (req, res) => {
    try {
 
      const user =req.user;

        if (!user) {
        return res.status(401).json({
        success: false,
         message: "Unauthorized Access"
        });
        }

      res.status(200).json({
        message: "Dashboard Successfully",
        user
      })

    } catch (error) {
        return res.status(400).json({
        success: false,
        message: error.message
        })   
    }
}



export { registerUser , loginUser , logoutUser , dashboard};