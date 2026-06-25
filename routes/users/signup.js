import { user } from "../../zod_validators/user.validator.js";
import { validate } from "../../middleware/validate.js";
import bycrypt from "bcryptjs"
import { User } from "../../db.js";
import mongoose from "mongoose";
import express from "express"

const router = express.Router();

router.post("/signup", validate(user), async function (req, res) {
    try {
        const { username, email, password } = req.body;
            const checkUser = await User.findOne({email});
            if(checkUser){
                return res.status(200).json({
                    message : "user already exists"
                })
                
            }
const hashedPassword = await bycrypt.hash(password,10);

        const signup = await User.create({
            username,
            email,
            password : hashedPassword
        })
        res.json({
            message : "user created successfully",
            signup
        });

    } catch (error){
        console.log(error);
        res.json({
            message: "internal server error"
        })
    }

})


router.post("/login", validate(user), async function (req, res) {
    const { username, email, password } = req.body;
    console.log(username, email, password);
    
    const finduser = await User.findOne({email})
    const isMatch = await bycrypt.compare(password,finduser.password);
    if(!isMatch){
        return res.json({
            msg : "access denied man you a fake"
        })
    }
    res.json({
        msg : "you have logged in successfully in the todo app"
    })


})
export default router;