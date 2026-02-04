import RelatorioRepository from '../repositories/RelatorioRepository.js';
import RelatorioSchema from "../schemas/RelatorioSchema.js"

class RelatorioService {
    static async listar(data) {
        const validatedFilter = RelatorioSchema.RelatorioListSchema.parse(data);
        const response = await RelatorioRepository.listar(validatedFilter);
        return response;
    }
}

export default RelatorioService;
