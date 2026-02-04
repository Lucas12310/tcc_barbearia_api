import Usuario from "../models/Usuario.js";
import mongoose from "mongoose";

class UsuarioRepository {
  static async listar(filtros, page = 1, limit = 10) {
    page = Math.max(page, 1);
    limit = Math.max(limit, 1);

    const skip = (page - 1) * limit;

    // Filtros dinâmicos
    const where = {};

    if (filtros.id) {
          where._id = new mongoose.Types.ObjectId(filtros.id);
        }
        
    if (filtros.nome) {
      where.nome = { $regex: filtros.nome, $options: 'i' };  // Filtro case-insensitive
    }

    // Filtro por email
    if (filtros.email) {
      where.email = { $regex: filtros.email, $options: "i" };
    }

    // Filtro para o ativo
    if (filtros.ativo === true) {
      where.ativo = true;
    } else if (filtros.ativo === false) {
      where.ativo = false;
    }

    const data = await Usuario.find(where)
    .skip(skip)
    .limit(limit)
    .sort({ nome: 1 })
    .select("-senha"); // <-- Exclui a senha;

  // Conta o total de documentos que atendem ao filtro
  const totalCount = await Usuario.countDocuments(where);
  const totalPages = Math.ceil(totalCount / limit);

  return {
    data,
    totalCount,
    totalPages,
    currentPage: page,
  };
  }

  static async inserir(data) {
      const usuario = new Usuario(data);
      await usuario.save();
      const userObj = usuario.toObject();
      delete userObj.senha;
      return userObj;
  }

  static async findByEmail(email) {
    return await Usuario.findOne({ email });
  }

  static async atualizar(id, data) {
    const usuario = await Usuario.findByIdAndUpdate(id, data, { new: true });
    const userObj = usuario.toObject();
    delete userObj.senha;
    return userObj;
  }
  static async excluir(id) {
    return await Usuario.findByIdAndDelete(id);
  }
  static async findById(id) {
    return await Usuario.findById(id);
  }
  static async updateUserPassword(id, hashedPassword) {
    const user = await Usuario.findByIdAndUpdate(
      id,
      { $set: { senha: hashedPassword } }).select('-senha -refreshToken -accessToken');
    return user;
  }
}
  
export default UsuarioRepository;
