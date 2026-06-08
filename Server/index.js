import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import authRoutes from "./src/routes/auth.Routes.js";
import bodyParser from "body-parser";
import userRoutes from "./src/routes/user.Routes.js";
import cookieParser from "cookie-parser";
import categoryRoutes from "./src/routes/categories.Routes.js";
import { errorHandler } from "./src/middleware/errorHandler.Middleware.js";
import menuRoutes from "./src/routes/menu.Routes.js"
dotenv.config();
const app = express();

app.use(helmet());
app.use(cors());
app.use(cookieParser());
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", authRoutes);
app.use("/api", userRoutes);
app.use("/api", categoryRoutes);
app.use("/api", menuRoutes);
app.use(errorHandler);

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
