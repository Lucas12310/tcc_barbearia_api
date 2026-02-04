import e from "express";
import ServicoController from "../controllers/ServicoController.js";
import ResponseHandler from "../middlewares/ResponseHandler.js"
import AuthMiddleware from "../middlewares/AuthMiddleware.js";
const router = e.Router();

router
  .get("/servicos",AuthMiddleware, ServicoController.listar, ResponseHandler)
  .post("/servicos",AuthMiddleware, ServicoController.inserir, ResponseHandler)
  .put("/servicos/:id",AuthMiddleware, ServicoController.atualizar, ResponseHandler)
  .delete("/servicos/:id",AuthMiddleware, ServicoController.excluir, ResponseHandler)
export default router;
