import ClienteRepository from '../repositories/ClienteRepository.js';
import ClienteSchema from "../schemas/ClienteSchema.js"


class ClienteService {
    static async listar(filtro, page = 1, limit = 10) {
      //converte para boolean
        if(filtro.ativo){
          filtro.ativo = JSON.parse(filtro.ativo)
        }
        const validatedFilter = ClienteSchema.ClienteListSchema.parse(filtro);
        const response = await ClienteRepository.listar(validatedFilter, page, limit);
        return response;
    }

    static async inserir(data) {
        const validatedData = ClienteSchema.ClienteCreateSchema.parse(data);
        //verificando se existe algum cadastro com nome + telefone igual
        const validatedClient = await ClienteService.listar(validatedData)
        if(validatedClient.totalCount >= 1){
          throw {
            error:true,
            message: "Cliente já cadastrado!",
            code:409
          }
        }
        const response = await ClienteRepository.inserir(validatedData);
        return response;
    }

    static async atualizar(id, data) {
        let filtro
        const validatedId = ClienteSchema.objectIdSchema.parse(id)
        const validatedData = ClienteSchema.ClienteUpdateSchema.parse(data);

        //buscando o cliente para iniciar a verificação para nao ter 2 cadastros com mesmo nome e telefone
        //aqui tenho o cliente que deseja atualizar
        const validatedClientId = await ClienteService.listar({id:validatedId})
        if(validatedClientId.data.length == 0){
          throw {
            error:true,
            message:"Cliente não encontrado!",
            code:404
          }
        }
    
        filtro = {
          nome:validatedData.nome,
          telefone:validatedData.telefone
        }
        
        const validatedClient = await ClienteService.listar(filtro)
        //verificando se ja existe um cliente com os dados que deseja alterar
        //verificando se esta alterando o mesmo cliente visto que o aplicativo vai enviar repetidamente todos os dados
        // se for o mesmo cliente ele permite
        if(validatedClient.totalCount >= 1){
        if(!validatedClientId.data[0]._id.equals(validatedClient.data[0]._id)){
          throw {
            error:true,
            message: "Não é possível alterar cliente devido já existir este cadastro!",
            code:409
          }
        }          
        }

        const response = await ClienteRepository.atualizar(validatedId, validatedData);
        
        return response;
    }

    static async excluir(id) {
        const validatedId = ClienteSchema.objectIdSchema.parse(id)
        const response = await ClienteRepository.excluir(validatedId);
        if(response == null){
          throw {
            error:true,
            message:"Cliente não encontrado!",
            code:404
          }
        }
        return response;
    }
}

export default ClienteService;
