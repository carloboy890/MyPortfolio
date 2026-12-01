import express from "express";
import cors from "cors";
dotenv.config();
import { connectDB } from "./config/db.js";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import userRoutes from "./routes/users.routes.js";
import authRoutes from "./routes/auth.routes.js";
import messagesRoutes from "./routes/messages.routes.js";

const app = express();

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  }),
);
app.use(express.json());

const db = await connectDB();

app.use(userRoutes(db));
app.use(authRoutes(db));
app.use(messagesRoutes(db));

const PORT = process.env.PORT || 5001;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
