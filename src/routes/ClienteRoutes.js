import e from "express";
import ClienteController from "../controllers/ClienteController.js";
import ResponseHandler from "../middlewares/ResponseHandler.js"
import AuthMiddleware from "../middlewares/AuthMiddleware.js";
const router = e.Router();

router
  .get("/clientes", AuthMiddleware, ClienteController.listar, ResponseHandler)
  .post("/clientes", AuthMiddleware, ClienteController.inserir, ResponseHandler)
  .put("/clientes/:id", AuthMiddleware, ClienteController.atualizar, ResponseHandler)
  .delete("/clientes/:id", AuthMiddleware, ClienteController.excluir, ResponseHandler)
export default router;
