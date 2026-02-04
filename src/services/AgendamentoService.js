import AgendamentoRepository from '../repositories/AgendamentoRepository.js';
import AgendamentoSchema from "../schemas/AgendamentoSchema.js"
import ServicoService from './ServicoService.js';

class AgendamentoService {
    static async listar(filtro, page = 1, limit = 10) {
        const validatedFilter = AgendamentoSchema.AgendamentoListSchema.parse(filtro);
        const response = await AgendamentoRepository.listar(validatedFilter, page, limit);
        return response;
    }

    static async inserir(data) {
        const validatedData = AgendamentoSchema.AgendamentoCreateSchema.parse(data);

        // Calcula o horário_fim com base no horario_inicio + duração (em minutos)
        const inicio = new Date(validatedData.horario_inicio);
        const horario_fim = new Date(inicio.getTime() + validatedData.duracao * 60 * 1000);

        // Busca serviços reais no banco
        const servicos = await ServicoService.listarIds(validatedData.servico_ids);

        if (servicos.length === 0) {
          throw {
            error: true,
            message: "Nenhum serviço encontrado",
            code: 404,
          };
        }

        // Monta snapshot
        const servicosSnapshot = servicos.map(s => ({
          servico_id: s._id,
          nome: s.nome,
          preco: s.preco
        }));

        // Remove "duracao" e "servico_ids", substitui por "servicos"
        const { duracao, servico_ids, ...resto } = validatedData;

        const dadosComHorarioFim = {
          ...resto,
          servicos: servicosSnapshot, // substituição aqui
          horario_inicio: inicio,
          horario_fim,
        };

        // Verifica conflito com o horário calculado
        const conflito = await AgendamentoRepository.detectarConflito(
          dadosComHorarioFim.horario_inicio,
          dadosComHorarioFim.horario_fim
        );

        if (conflito) {
          throw {
            error: true,
            message: "Conflito de Horário!",
            code: 409,
          };
        }

        // Salva no repositório
        const response = await AgendamentoRepository.inserir(dadosComHorarioFim);
        return response;
    }

    static async atualizar(id, data) {
      const validatedId = AgendamentoSchema.objectIdSchema.parse(id);
      const validatedData = AgendamentoSchema.AgendamentoUpdateSchema.parse(data);

      // Calcula o horário_fim com base na duração
      const inicio = new Date(validatedData.horario_inicio);
      const horario_fim = new Date(inicio.getTime() + validatedData.duracao * 60 * 1000);

      // Remove duracao e monta o objeto final
      const { duracao, ...resto } = validatedData;
      const dadosComHorarioFim = {
        ...resto,
        horario_inicio: inicio,
        horario_fim
      };
      
      // Verifica conflito (ignorando o próprio ID)
      const conflito = await AgendamentoRepository.detectarConflito(
        dadosComHorarioFim.horario_inicio,
        dadosComHorarioFim.horario_fim,
        validatedId
      );
      
      if (conflito) {
        throw {
          error: true,
          message: "Conflito de Horário!",
          code: 409
        };
      }
      
      // Atualiza no banco
      const response = await AgendamentoRepository.atualizar(validatedId, dadosComHorarioFim);
      return response;
    }

    static async excluir(id) {
        const validatedId = AgendamentoSchema.objectIdSchema.parse(id)
        const response = await AgendamentoRepository.excluir(validatedId);
        if(response == null){
          throw {
            error:true,
            message:"Agendamento não encontrado!",
            code:404
          }
        }
        return response;
    }
}

export default AgendamentoService;
