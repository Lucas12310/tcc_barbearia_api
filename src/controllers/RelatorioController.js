import CommonResponse from "../utils/CommonResponse.js";
import RelatorioService from "../services/RelatorioService.js";

class relatorioController {
  static listar = async (req, res, next) => {
    try {
      const response = await RelatorioService.listar(req.query);
      res.status(200).json(CommonResponse.success(response));
    } catch (error) {
      next(error);
    }
  };
}

export default relatorioController;
