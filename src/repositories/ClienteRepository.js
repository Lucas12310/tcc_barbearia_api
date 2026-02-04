import Cliente from "../models/Cliente.js";
import mongoose from "mongoose";

class ClienteRepository {
  static async listar(filtros, page = 1, limit = 10) {
    page = Math.max(page, 1);
    limit = Math.max(limit, 1);

    const skip = (page - 1) * limit;

    // Filtros dinâmicos
    const where = {};

    if (filtros.id) {
          where._id = new mongoose.Types.ObjectId(filtros.id);
        }
        
    // Filtro para nome do cliente
    if (filtros.nome) {
      where.nome = { $regex: filtros.nome, $options: 'i' };  // Filtro case-insensitive
    }

    // Filtro para o telefone
    if (filtros.telefone) {
      where.telefone = { $regex: filtros.telefone, $options: 'i' };  // Filtro case-insensitive
    }

    // Filtro para o ativo
    if (filtros.ativo === true) {
      where.ativo = true;
    } else if (filtros.ativo === false) {
      where.ativo = false;
    }

    const data = await Cliente.find(where)
    .skip(skip)
    .limit(limit)
    .sort({ nome: 1 });

  // Conta o total de documentos que atendem ao filtro
  const totalCount = await Cliente.countDocuments(where);
  const totalPages = Math.ceil(totalCount / limit);

  return {
    data,
    totalCount,
    totalPages,
    currentPage: page,
  };
  }

  static async inserir(data) {
      const cliente = new Cliente(data);
      return await cliente.save();
  }

  static async atualizar(id, data) {
    return await Cliente.findByIdAndUpdate(id, data, { new: true });
  }
  static async excluir(id) {
    return await Cliente.findByIdAndDelete(id);
  }
}

export default ClienteRepository;
