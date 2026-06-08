import express from "express";
import { validate } from "../middleware/validate.Middleware.js";
import { registerSchema, loginSchema } from "../validation/auth.Validation.js";
import {
  registerController,
  loginController,
  refreshToken,
} from "../controller/auth.Controller.js";
import { authRateLimit } from "../middleware/ratelimit.Middleware.js";

const route = express.Router();

route.post(
  "/auth/register",
  validate(registerSchema),
  authRateLimit,
  registerController,
);
route.post(
  "/auth/login",
  validate(loginSchema),
  authRateLimit,
  loginController,
);
route.post("/auth/refresh", refreshToken);
export default route;
