import UsuarioRepository from '../repositories/UsuarioRepository.js';
import UsuarioSchema from "../schemas/UsuarioSchema.js"
import bcrypt from "bcrypt";

class UsuarioService {
    static async listar(filtro, page = 1, limit = 10) {
        if(filtro.preco){
          filtro.preco = Number(filtro.preco)
        }
        //converte para boolean
        if(filtro.ativo){
          filtro.ativo = JSON.parse(filtro.ativo)
        }
        const validatedFilter = UsuarioSchema.UsuarioListSchema.parse(filtro);
        const response = await UsuarioRepository.listar(validatedFilter, page, limit);
        return response;
    }

    static async inserir(data) {
        const validatedData = UsuarioSchema.UsuarioCreateSchema.parse(data);
        //verificando se email ja existe
        const validatedEmail = await UsuarioRepository.findByEmail(validatedData.email);
        if (validatedEmail) {
          throw { 
            code: 409, 
            message: "Usuário já cadastrado com este email" 
          };
        }

        validatedData.senha = await bcrypt.hash(validatedData.senha, 10);
        const response = await UsuarioRepository.inserir(validatedData);
        return response;
    }

    static async atualizar(id, data) {
        const validatedId = UsuarioSchema.objectIdSchema.parse(id)
        const validatedData = UsuarioSchema.UsuarioUpdateSchema.parse(data);
        let filtro = {
          id:validatedId
        }
        const userExist = await UsuarioRepository.listar(filtro)
        if(userExist.totalCount < 1){
            throw { 
              code: 404, 
              message: "Usuário não encontrado" 
            };
        }
          //verificando se email ja existe e se é o usuario que esta tentando atualizar as proprias informações
          const validatedEmail = await UsuarioRepository.findByEmail(validatedData.email);
          if(validatedEmail && !validatedEmail._id.equals(validatedId)){
            throw { 
              code: 409, 
              message: "Usuário já cadastrado com este email" 
            };
          }
        
        const response = await UsuarioRepository.atualizar(validatedId, validatedData);
        return response;
    }

    static async excluir(id) {
        const validatedId = UsuarioSchema.objectIdSchema.parse(id)
        const response = await UsuarioRepository.excluir(validatedId);
        if(response == null){
          throw {
            error:true,
            message:"Usuário não encontrado!",
            code:404
          }
        }
        return response;
    }
}

export default UsuarioService;
