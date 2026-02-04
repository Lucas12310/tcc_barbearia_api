import CommonResponse from "../utils/CommonResponse.js";
import ClienteService from "../services/ClienteService.js";

class ClienteController {
  static listar = async (req, res, next) => {
    try {
      const response = await ClienteService.listar(req.query, req.query.page, req.query.limit);
      res.status(200).json(CommonResponse.success(response));
    } catch (error) {
      next(error);
    }
  };
  static inserir = async (req, res, next) => {
    try {
      const response = await ClienteService.inserir(req.body);
      res.status(201).json(CommonResponse.success(response));
    } catch (error) {
      next(error);
    }
  };

  static atualizar = async (req, res,next) => {
    try {
      const { id } = req.params;
      const data = req.body;
      const response = await ClienteService.atualizar(id ,data);
      res.status(200).json(CommonResponse.success(response));
    } catch (error) {
      next(error);
    }
  };

  static excluir = async (req, res,next) => {
    try {
      const { id } = req.params;
      const response = await ClienteService.excluir(id);
      res.status(204).json(CommonResponse.success(response));
    } catch (error) {
      next(error);
    }
  };

}

export default ClienteController;
