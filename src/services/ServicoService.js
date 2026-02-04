import ServicoRepository from '../repositories/ServicoRepository.js';
import ServicoSchema from "../schemas/ServicoSchema.js"


class ServicoService {
    static async listar(filtro, page = 1, limit = 10) {
        if(filtro.preco){
          filtro.preco = Number(filtro.preco)
        }
        if(filtro.ativo){
          filtro.ativo = JSON.parse(filtro.ativo)
        }
        const validatedFilter = ServicoSchema.ServicoListSchema.parse(filtro);
        const response = await ServicoRepository.listar(validatedFilter, page, limit);
        return response;
    }
    
    //método para trazer os ids passados como parametro ao realizar um agendamento para trazer os dados do serviço com o intuito de guardar o preço atual,
    //evitando assim o problema de alteração do valor futuramente e afetar os agendamentos que já foram atendidos. "SnapShot".
    static async listarIds(ids){
        const response = await ServicoRepository.listarIds(ids)
        return response
    }

    static async inserir(data) {
        const validatedData = ServicoSchema.ServicoCreateSchema.parse(data);
        //acrescentando o campo ativo, pois se o serviço estiver inativo posso criar um novo com mesmo nome e preço
        const newValidatedData = { ...validatedData, ativo: true };
        
        //verificando se existe algum cadastro com nome + preco igual
        const validatedServico = await ServicoService.listar(newValidatedData)
        if(validatedServico.totalCount >= 1){
          throw {
            error:true,
            message: "Serviço já cadastrado!",
            code:409
          }
        }
        const response = await ServicoRepository.inserir(validatedData);
        return response;
    }

    static async atualizar(id, data) {
        let filtro
        const validatedId = ServicoSchema.objectIdSchema.parse(id)
        const validatedData = ServicoSchema.ServicoUpdateSchema.parse(data);
        const newValidatedData = { ...validatedData, ativo: true };
         //buscando o serviço para iniciar a verificação para nao ter 2 cadastros com mesmo nome e preço
        //aqui tenho o serviço que deseja atualizar
        const validatedServicoId = await ServicoService.listar({id:validatedId})
        if(validatedServicoId.data.length == 0){
          throw {
            error:true,
            message:"Serviço não encontrado!",
            code:404
          }
        }
       
        const validatedServico = await ServicoService.listar(newValidatedData)
        //verificando se ja existe um serviço com os dados que deseja alterar
        //verificando se esta alterando o mesmo serviço visto que o aplicativo vai enviar repetidamente todos os dados
        // se for o mesmo serviço ele permite
        if(validatedServico.totalCount >= 1){
        if(!validatedServicoId.data[0]._id.equals(validatedServico.data[0]._id)){
          throw {
            error:true,
            message: "Não é possível alterar o serviço devido já existir este cadastro!",
            code:409
          }
        }          
        }

        const response = await ServicoRepository.atualizar(validatedId, validatedData);
        return response;
    }

    static async excluir(id) {
        const validatedId = ServicoSchema.objectIdSchema.parse(id)
        const response = await ServicoRepository.excluir(validatedId);
        if(response == null){
          throw {
            error:true,
            message:"Serviço não encontrado!",
            code:404
          }
        }
        return response;
    }
}

export default ServicoService;
