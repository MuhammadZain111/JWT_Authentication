import express from "express";
import dotenv from "dotenv";
import cors from "cors"; 
import connectDB from "./config/Db.js";



const app = express();


dotenv.config();
connectDB();

// Middleware
app.use(express.json());
app.use(cors());

app.use(cors({
  origin: "http://localhost:5173", // frontend URL
  methods: ["GET","POST","PUT","DELETE"], // allowed HTTP methods
  credentials: true // allow cookies/auth headers
}));



export default app;