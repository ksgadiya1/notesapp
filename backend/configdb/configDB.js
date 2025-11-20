import mongoose from 'mongoose'
import dotenv from "dotenv";
dotenv.config();


const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_RUL)
        console.log("conncetion hogya hai")
        
    } catch (error) {
        console.log("kuch dikat hai", error.message)
        process.exit(1)

    }
};

export default connectDB;