import express from "express";
import cors from "cors";
dotenv.config();
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import userRoutes from "./routes/users.routes.js";
import authRoutes from "./routes/auth.routes.js";
import messagesRoutes from "./routes/messages.routes.js";
import cookieParser from "cookie-parser";

const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173", "https://carloboy890.github.io"],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());

const db = await connectDB();

app.use(userRoutes(db));
app.use(authRoutes(db));
app.use(messagesRoutes(db));

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
