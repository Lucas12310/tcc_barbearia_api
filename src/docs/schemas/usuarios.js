const usuarioSchemas = {
  usuarioFiltro: {
    type: 'object',
    properties: {
      id:    { type: 'string', description: 'ID do usuário', example: '6855c1eee034fd34a8825acc' },
      nome:  { type: 'string', description: 'Nome do usuário', example: 'João da Silva' },
      email: { type: 'string', description: 'Email do usuário', example: 'joao@email.com' },
      ativo: { type: 'boolean', description: 'Status do usuário (ativo/inativo)', example: true }
    }
  },

  usuarioDetalhes: {
    type: 'object',
    properties: {
      nome:  { type: 'string', example: 'João da Silva' },
      email: { type: 'string', example: 'joao@email.com' },
      senha: { type: 'string', example: '123456' }
    }
  },

  usuarioListagemResposta: {
    type: 'object',
    properties: {
      error:   { type: 'boolean', example: false },
      code:    { type: 'integer', example: 200 },
      message: { type: 'string', example: 'Requisição bem sucedida.' },
      data: {
        type: 'object',
        properties: {
          data: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                _id:  { type: 'string', example: '685e1642c28766ca3bfa68ed' },
                nome: { type: 'string', example: 'João da Silva' },
                email:{ type: 'string', example: 'joao@email.com' },
                ativo:{ type: 'boolean', example: true }
              }
            }
          },
          totalCount:  { type: 'integer', example: 1 },
          totalPages:  { type: 'integer', example: 1 },
          currentPage: { type: 'integer', example: 1 }
        }
      }
    }
  },

  usuarioPostResposta: {
    type: 'object',
    properties: {
      error:   { type: 'boolean', example: false },
      code:    { type: 'integer', example: 201 },
      message: { type: 'string', example: 'Usuário criado com sucesso.' },
      data: {
        type: 'object',
        properties: {
          _id:   { type: 'string', example: '685f282a3eb23791a7843776' },
          nome:  { type: 'string', example: 'João da Silva' },
          email: { type: 'string', example: 'joao@email.com' }
        }
      }
    }
  },

  usuarioPutResposta: {
    type: 'object',
    properties: {
      error:   { type: 'boolean', example: false },
      code:    { type: 'integer', example: 200 },
      message: { type: 'string', example: 'Usuário atualizado com sucesso.' },
      data: {
        type: 'object',
        properties: {
          _id:   { type: 'string', example: '685e1642c28766ca3bfa68ed' },
          nome:  { type: 'string', example: 'João da Silva' },
          email: { type: 'string', example: 'joao@email.com' }
        }
      }
    }
  }
};

export default usuarioSchemas;
