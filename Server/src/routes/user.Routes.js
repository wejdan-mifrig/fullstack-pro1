import express from "express";
import { adminOnly } from "../middleware/adminOnly.Middleware.js";
import { protect } from "../middleware/protect.Middleware.js";
import {
  deleteUserController,
  getAllUsersController,
  getUserByEmailController,
  getUserByIdController,
  updateUserInfoController,
} from "../controller/user.Controller.js";
import { globalRateLimit } from "../middleware/ratelimit.Middleware.js";
const route = express.Router();

route.get("/all-users", protect, adminOnly, getAllUsersController);
route.get("/user-email/:email", protect, getUserByEmailController);
route.get("/user-id/:id", protect, getUserByIdController);
route.delete("/user/delete/:id", protect, deleteUserController);
route.put(
  "/user/update/:id",
  protect,
  globalRateLimit,
  updateUserInfoController,
);

export default route;
