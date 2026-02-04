import e from "express";
import AgendamentoController from "../controllers/AgendamentoController.js";
import ResponseHandler from "../middlewares/ResponseHandler.js"
import AuthMiddleware from "../middlewares/AuthMiddleware.js";

const router = e.Router();

router
  .get("/agendamentos", AuthMiddleware, AgendamentoController.listar, ResponseHandler)
  .post("/agendamentos", AuthMiddleware, AgendamentoController.inserir, ResponseHandler)
  .put("/agendamentos/:id", AuthMiddleware, AgendamentoController.atualizar, ResponseHandler)
  .delete("/agendamentos/:id", AuthMiddleware, AgendamentoController.excluir, ResponseHandler)
export default router;
