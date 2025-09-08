import mongoose from "mongoose"

const connectDb=async()=>
{
    try{
     await mongoose.connect(process.env.MONGODB_URL)
     console.log("mongodb connected");
    }
    catch(error)
    {
        console.log("mongodb connection failed",error.message);
        process.exit(1); // Exit the process with failure
    }
}
export default connectDb;