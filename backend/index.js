import express from "express";
import dotenv from "dotenv";
import bookRouter from "./router/book.route.js";
import { connectDb } from "./config/db.connect.js";
import cors from "cors";


dotenv.config();

const PORT = process.env.PORT || 1020;

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDb();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: "GET,POST,PUT,DELETE",
    allowedHeaders: ["Content-Type", "Authorization"]
}))

app.use("/book", bookRouter)

app.listen(PORT, () => {
    console.log(`Server started on http://localhost:${PORT}`);
});