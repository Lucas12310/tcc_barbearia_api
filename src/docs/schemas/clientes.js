const clienteSchemas = {
  clienteFiltro: {
    type: 'object',
    properties: {
      id:          { type: 'string', description: 'ID do cliente (ObjectId do MongoDB)', example: '6855c1eee034fd34a8825acc' },
      nome:        { type: 'string', description: 'Nome do cliente', example: 'Lucas Fernandes' },
      telefone:    { type: 'string', description: 'Telefone do cliente (apenas números)', example: '69999999999' },
      ativo:       { type: 'boolean', description: 'Status de atividade do cliente (true para ativos, false para inativos)', example: true }
    }
  },

  clienteListagemResposta: {
    type: 'object',
    properties: {
      error: { type: 'boolean', example: false },
      code: { type: 'integer', example: 200 },
      message: { type: 'string', example: 'Requisição bem sucedida.' },
      data: {
        type: 'object',
        properties: {
          data: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                id:         { type: 'string', example: '6855c1eee034fd34a8825acc' },
                nome:        { type: 'string', example: 'Lucas Fernandes' },
                telefone:    { type: 'string', example: '69999999999' },
                observacoes: { type: 'string', example: 'gosta de degrade' }
              }
            }
          },
          totalCount: { type: 'integer', example: 1 },
          totalPages: { type: 'integer', example: 1 },
          currentPage: { type: 'integer', example: 1 }
        }
      }
    },
    example: {
      error: false,
      code: 200,
      message: 'Requisição bem sucedida.',
      data: {
        data: [
          {
            id: '6855c1eee034fd34a8825acc',
            nome: 'Lucas Fernandes',
            telefone: '69999999999',
            observacoes: 'gosta de degrade'
          }
        ],
        totalCount: 1,
        totalPages: 1,
        currentPage: 1
      }
    }
  },

  clienteDetalhes: {
    type: 'object',
    properties: {
      nome:        { type: 'string', description: 'Nome do cliente', example: 'Lucas Fernandes' },
      telefone:    { type: 'string', description: 'Telefone do cliente', example: '69999999999' },
      observacoes: { type: 'string', description: 'Observações adicionais', example: 'gosta de degrade' }
    }
  },

  clientePostResposta: {
    type: 'object',
    required: ['nome', 'telefone'],
    properties: {
      nome:        { type: 'string', description: 'Nome do cliente' },
      telefone:    { type: 'string', description: 'Telefone do cliente (somente números)' },
      observacoes: { type: 'string', description: 'Observações adicionais sobre o cliente' }
    },
    example: {
      error: false,
      code: 200,
      message: 'Requisição bem sucedida.',
      data: {
        id: '6855c1eee034fd34a8825acc',
        nome: 'Lucas Fernandes',
        telefone: '69999999999',
        observacoes: 'gosta de degrade'
      }
    }
  },

  clientePutResponse: {
    type: 'object',
    properties: {
      error: { type: 'boolean', example: false },
      code: { type: 'integer', example: 202 },
      message: { type: 'string', example: 'Requisição bem sucedida.' },
      data: {
        type: 'object',
        properties: {
          id:         { type: 'string', example: '6855c1eee034fd34a8825acc' },
          nome:        { type: 'string', description: 'Nome do cliente', example: 'João da Silva' },
          telefone:    { type: 'string', description: 'Telefone do cliente', example: '69999999999' },
          observacoes: { type: 'string', description: 'Observações sobre o cliente', example: 'cliente frequente' }
        }
      }
    },
    example: {
      error: false,
      code: 200,
      message: 'Requisição bem sucedida.',
      data: {
        id: '6855c1eee034fd34a8825acc',
        nome: 'João da Silva',
        telefone: '69999999999',
        observacoes: 'cliente frequente'
      }
    }
  }
};

export default clienteSchemas;
