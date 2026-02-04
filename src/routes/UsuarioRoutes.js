import e from "express";
import UsuarioController from "../controllers/UsuarioController.js";
import ResponseHandler from "../middlewares/ResponseHandler.js"
import AuthMiddleware from "../middlewares/AuthMiddleware.js";
const router = e.Router();

router
  .get("/usuarios",AuthMiddleware, UsuarioController.listar, ResponseHandler)
  .post("/usuarios",AuthMiddleware, UsuarioController.inserir, ResponseHandler)
  .put("/usuarios/:id",AuthMiddleware, UsuarioController.atualizar, ResponseHandler)
  .delete("/usuarios/:id",AuthMiddleware, UsuarioController.excluir, ResponseHandler)
export default router;
