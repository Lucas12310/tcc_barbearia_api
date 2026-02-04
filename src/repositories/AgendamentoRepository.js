import Agendamento from "../models/Agendamento.js";
import mongoose from "mongoose";

class AgendamentoRepository {
  static async listar(filtros, page = 1, limit = 10) {
    page = Math.max(page, 1);
    limit = Math.max(limit, 1);

    const skip = (page - 1) * limit;

    // Filtros dinâmicos
    const where = {};

    if (filtros.id) {
      where._id = new mongoose.Types.ObjectId(filtros.id);
    }

    // Filtro por cliente_id
    if (filtros.cliente_id) {
      where.cliente_id = new mongoose.Types.ObjectId(filtros.cliente_id);
    }

    // Filtro por status ('agendado', 'atendido', 'desmarcado')
    if (filtros.status) {
      where.status = filtros.status;
    }

    // Filtro por intervalo de datas - horário de início
    if (filtros.horario_inicio) {
      const dataInicio = new Date(filtros.horario_inicio);
      where.horario_inicio = { ...where.horario_inicio, $gte: dataInicio };
    }

    if (filtros.horario_fim) {
      const dataFim = new Date(filtros.horario_fim);
      where.horario_fim = { ...where.horario_fim, $lte: dataFim };
    }
    //console.log(filtros)
    const data = await Agendamento.find(where)
    .skip(skip)
    .limit(limit)
    .sort({ horario_inicio: 1 })
    .populate('cliente_id')
    .populate('servicos');

  // Conta o total de documentos que atendem ao filtro
  const totalCount = await Agendamento.countDocuments(where);
  const totalPages = Math.ceil(totalCount / limit);

  return {
    data,
    totalCount,
    totalPages,
    currentPage: page,
  };
  }

  static async inserir(data) {
      const agendamento = new Agendamento(data);
      return await agendamento.save();
  }

  static async atualizar(id, data) {
    return await Agendamento.findByIdAndUpdate(id, data, { new: true });
  }
  static async excluir(id) {
    return await Agendamento.findByIdAndDelete(id);
  }

  static async detectarConflito(horario_inicio, horario_fim, ignorarId = null) {
    const filtro = {
      horario_inicio: { $lt: horario_fim },
      horario_fim: { $gt: horario_inicio },
      status: { $ne: "desmarcado" }
    };

    if (ignorarId) {
      filtro._id = { $ne: ignorarId };
    }

    return await Agendamento.findOne(filtro);
  }

}

export default AgendamentoRepository;
