import jwt from 'jsonwebtoken';

const generateAuthToken=async(userId)=>
{
    try{
         const token=await jwt.sign({userId},process.env.JWT_SECRET,{expiresIn:"10d"});
         return token;  
    }
    catch(error)
    {
        console.error("Error generating auth token:", error);
        throw new Error("Token generation failed");
    }
}
export default generateAuthToken;