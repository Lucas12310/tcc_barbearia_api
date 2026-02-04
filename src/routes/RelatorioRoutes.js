import e from "express";
import RelatorioController from "../controllers/RelatorioController.js";
import ResponseHandler from "../middlewares/ResponseHandler.js"
import AuthMiddleware from "../middlewares/AuthMiddleware.js";
const router = e.Router();

router
  .get("/relatorios",AuthMiddleware, RelatorioController.listar, ResponseHandler)
export default router;
