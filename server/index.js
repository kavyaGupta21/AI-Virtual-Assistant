import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
import authRouter from "./routes/authRoutes.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import userRouter from "./routes/userRoutes.js";
import geminiResponse from "./gemini.js";
dotenv.config();

const app = express();


app.use(cors({
    origin: [
        "http://localhost:5173",
        "http://localhost:5174",
        "https://ai-virtual-assistant-zim2.vercel.app",
        "https://ai-virtual-assistant-zim2-ebv3399ig.vercel.app"
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
const port = process.env.PORT || 5000;
app.use(cookieParser());
app.use(express.json());
app.use("/api/auth",authRouter);
app.use("/api/user",userRouter);


app.listen(port, () => {
    connectDb();
    console.log("server started");
    }
);