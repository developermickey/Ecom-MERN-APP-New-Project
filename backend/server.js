import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
dotenv.config();
import authRoutes from "./routes/authRoute.js";

const app = express();
app.use(cors(
    
));
app.use(express.json());    
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
    res.send("Hello World!");
});

const PORT = process.env.PORT || 5001;
connectDB();
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});