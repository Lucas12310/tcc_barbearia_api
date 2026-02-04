import Servico from "../models/Servico.js";
import mongoose from "mongoose";

class ServicoRepository {
  static async listar(filtros, page = 1, limit = 10) {
    page = Math.max(page, 1);
    limit = Math.max(limit, 1);

    const skip = (page - 1) * limit;

    // Filtros dinâmicos
    const where = {};

    if (filtros.id) {
          where._id = new mongoose.Types.ObjectId(filtros.id);
        }
        
    // Filtro para nome do serviço
    if (filtros.nome) {
      where.nome = { $regex: filtros.nome, $options: 'i' };  // Filtro case-insensitive
    }

    if (filtros.preco !== undefined) {
      where.preco = Number(filtros.preco);
    }

    // Filtro para o ativo
    if (filtros.ativo === true) {
      where.ativo = true;
    } else if (filtros.ativo === false) {
      where.ativo = false;
    }

    const data = await Servico.find(where)
    .skip(skip)
    .limit(limit)
    .sort({ nome: 1 });

  // Conta o total de documentos que atendem ao filtro
  const totalCount = await Servico.countDocuments(where);
  const totalPages = Math.ceil(totalCount / limit);

  return {
    data,
    totalCount,
    totalPages,
    currentPage: page,
  };
  }

  static async listarIds(ids){
    return await Servico.find({ _id: { $in: ids } });
  }
  
  static async inserir(data) {
      const servico = new Servico(data);
      return await servico.save();
  }

  static async atualizar(id, data) {
    return await Servico.findByIdAndUpdate(id, data, { new: true });
  }
  static async excluir(id) {
    return await Servico.findByIdAndDelete(id);
  }
}

export default ServicoRepository;
