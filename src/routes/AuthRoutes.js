import e from "express";
import AuthController from '../controllers/AuthController.js';
import ResponseHandler from "../middlewares/ResponseHandler.js"
import AuthMiddleware from "../middlewares/AuthMiddleware.js";

const router = e.Router();

router
  .post("/forgot-password", AuthController.forgotPassword, ResponseHandler)
  .post("/reset-password", AuthController.resetPassword, ResponseHandler)
  .post("/login", AuthController.Login, ResponseHandler)
  .post("/logout", AuthMiddleware, AuthController.Logout, ResponseHandler)
  .post("/refresh-token", AuthMiddleware, AuthController.RefreshToken, ResponseHandler)
  .post("/revoke-token", AuthMiddleware, AuthController.RevokeToken, ResponseHandler)

export default router;