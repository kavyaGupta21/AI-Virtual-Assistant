import User from '../models/userModel.js';
import bcrypt from 'bcryptjs';
import generateAuthToken from '../config/token.js';

export const signup= async(req,res)=>
{
    try{
       const {name,email,password}=req.body;
        //  if(!name || !email || !password)
        //  {
        //     return res.status(400).json({message:"Please fill all the fields"});
        //  }
         const existEmail=await User.findOne({email});
            if(existEmail)
            {
                return res.status(400).json({message:"Email already exists"});
            }
            if(password.length<6 )
            {
                return res.status(400).json({message:"Password must be at least 6 characters long"});
            }
            const hashedPassword=await bcrypt.hash(password,10);

            const newUser=await User.create({
                name,
                email,
                password:hashedPassword,
            });
            const token=await generateAuthToken(newUser._id);

            res.cookie("token",token,{
                httpOnly:true,
                secure:true,
                sameSite:"strict",
                maxAge:7*24*60*60*1000 
            }); 
return res.status(201).json(newUser.toObject());
    }
    catch(error)
    {
        console.error("Error in signup:", error);
        return res.status(500).json({message:"Internal server error"}); 
 
    }
}


//login user
export const login=async(req,res)=>
{
    try{

        const {email,password}=req.body;

        const user=await User.findOne({email})
        if(!user)
        {
            return res.status(400).json({message:"Email does not exist"});
        }
        const isPasswordValid=await bcrypt.compare(password,user.password);
        if(!isPasswordValid)
        {
            return res.status(400).json({message:"Invalid password"});
        }   
        const token=await generateAuthToken(user._id);
        res.cookie("token",token,{
            httpOnly:true,
            secure:true,
            sameSite:"strict",
            maxAge:7*24*60*60*1000 
        });
        return res.status(200).json(user)

    }
    catch(error)
    {
        console.error("Error in login:", error);
        return res.status(500).json({message:"Internal server error"}); 
    }
}


//logout user
export const logout=async(req,res)=>
{
    try{
        res.clearCookie("token");
        return res.status(200).json({message:"User logged out successfully"});
    }
    catch(error)
    {
        console.error("Error in logout:", error);
        return res.status(500).json({message:"Internal server error"}); 
    }
}