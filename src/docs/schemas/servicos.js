const servicoSchemas = {
  servicoFiltro: {
    type: 'object',
    properties: {
      id:    { type: 'string', description: 'ID do serviço (ObjectId do MongoDB)', example: '6855c1eee034fd34a8825acc' },
      nome:  { type: 'string', description: 'Nome do serviço', example: 'Corte degradê' },
      preco: { type: 'number', description: 'Preço do serviço', example: 30 },
      ativo: { type: 'boolean', description: 'Status de atividade do serviço (true para ativos, false para inativos)', example: true }
    }
  },

  servicoListagemResposta: {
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
                _id:   { type: 'string', example: '685e1642c28766ca3bfa68ed' },
                nome:  { type: 'string', example: 'degrade na zero' },
                preco: { type: 'number', example: 1 },
                ativo: { type: 'boolean', example: true }
              }
            }
          },
          totalCount:   { type: 'integer', example: 1 },
          totalPages:   { type: 'integer', example: 1 },
          currentPage:  { type: 'integer', example: 1 }
        }
      }
    }
  },

  servicoDetalhes: {
    type: 'object',
    properties: {
      nome:  { type: 'string', description: 'Nome do serviço', example: 'degrade na zero' },
      preco: { type: 'number', description: 'Preço do serviço', example: 10 },
      ativo: { type: 'boolean', description: 'Status de atividade do serviço (true para ativo, false para inativo)', example: true }
    }
  },
  servicoPost: {
      type: 'object',
      properties: {
        nome:  { type: 'string', description: 'Nome do serviço', example: 'degrade na zero' },
        preco: { type: 'number', description: 'Preço do serviço', example: 10 },
      }
    },
  servicoPostResposta: {
    type: 'object',
    properties: {
      error:   { type: 'boolean', example: false },
      code:    { type: 'integer', example: 200 },
      message: { type: 'string', example: 'Requisição bem sucedida.' },
      data: {
        type: 'object',
        properties: {
          _id:   { type: 'string', example: '685f282a3eb23791a7843776' },
          nome:  { type: 'string', example: 'degrade na zero' },
          preco: { type: 'number', example: 2 },
          ativo: { type: 'boolean', example: true }
        }
      }
    }
  },

  servicoPutResponse: {
    type: 'object',
    properties: {
      error:   { type: 'boolean', example: false },
      code:    { type: 'integer', example: 200 },
      message: { type: 'string', example: 'Requisição bem sucedida.' },
      data: {
        type: 'object',
        properties: {
          _id:   { type: 'string', example: '685e1642c28766ca3bfa68ed' },
          nome:  { type: 'string', example: 'degrade na zero' },
          preco: { type: 'number', example: 10 },
          ativo: { type: 'boolean', example: true}
        }
      }
    }
  }
};

export default servicoSchemas;
