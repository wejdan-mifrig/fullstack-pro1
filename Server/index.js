import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import authRoutes from "./src/routes/auth.Routes.js";
import bodyParser from "body-parser";
import userRoutes from "./src/routes/user.Routes.js";
import cookieParser from "cookie-parser";
import categoryRoutes from "./src/routes/categories.Routes.js";
import menuRoutes from "./src/routes/menu.Routes.js";
import { errorHandler } from "./src/middleware/errorHandler.Middleware.js";

dotenv.config();

const app = express();
app.use(helmet());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["PUT", "POST", "PATCH", "GET", "DELETE"]
}));

app.use(cookieParser());
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", authRoutes);
app.use("/api", userRoutes);
app.use("/api", categoryRoutes);
app.use("/api", menuRoutes);

const port = process.env.PORT || 5000; 
app.use(errorHandler);

app.listen(port, () => {
    console.log('server running on port ${port}');
});
