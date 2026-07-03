import User from "../model/user_model.js";
import {redis} from "../lib/redis.js";

export const createUser = async (req,res)=>{
    try {
        const {name,email,password} = req.body;
        if(!name || !email || !password){
            return res.status(400).json({
                message:"Please fill all the fields"
            });
        }

        const existingUser = await User.findOne({email});
        if( existingUser){
            return res.status(400).json({
                message:"User already exists"
            });
        }

        await redis.del("users");

        const user = await User.create({
            name,
            email,
            password
        });

        res.status(201).json({
            message:"User created successfully",
            user
        });
    }catch (error) {
        res.status(500).json({
            message:"Internal server error",
            error:error.message
        });
    }
}

export const getUser = async (req,res)=>{
    try{

        const cachedUser = await redis.get("users");
        if(cachedUser){
            return res.status(200).json({
                message:"All User fetched successfully from cache",
                user:JSON.parse(cachedUser)
            });
        }

        const user = await User.find();

        await redis.set("users", JSON.stringify(user));

        res.status(200).json({
            message:"All User fetched successfully",
            user
        });
    }catch (e){
        res.status(500).json({
            message:"Internal server error",
            error:e.message
        });
    }
}

