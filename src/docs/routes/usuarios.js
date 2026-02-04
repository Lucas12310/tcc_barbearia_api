const usuarioRoutes = {
  '/usuarios': {
    get: {
      tags: ['Usuários'],
      summary: 'Lista todos os usuários cadastrados',
      description: `
        #### Caso de Uso
        Permitir a listagem de usuários cadastrados no sistema, com filtros e paginação.

        #### Objetivo da Funcionalidade
        Buscar usuários cadastrados, com opção de filtrar por nome, e-mail ou status (ativo/inativo).

        #### Regras de Negócio Envolvidas
        - Permitir filtros por nome, email e ativo.
        - Não retornar o campo de senha por segurança.
        - Paginar os resultados.

        #### Resultado Esperado
        Retornar metadados da paginação e a lista de usuários encontrados.
      `,
      parameters: [
        {
          name: 'id',
          in: 'query',
          required: false,
          schema: { $ref: '#/components/schemas/usuarioFiltro/properties/id' },
          description: 'ID do usuário (ObjectId do MongoDB)'
        },
        {
          name: 'nome',
          in: 'query',
          required: false,
          schema: { $ref: '#/components/schemas/usuarioFiltro/properties/nome' },
          description: 'Nome do usuário'
        },
        {
          name: 'email',
          in: 'query',
          required: false,
          schema: { $ref: '#/components/schemas/usuarioFiltro/properties/email' },
          description: 'Email do usuário'
        },
        {
          name: 'ativo',
          in: 'query',
          required: false,
          schema: {
            type: 'boolean',
            example: true
          },
          description: 'Status do usuário (ativo ou inativo)'
        },
        {
          name: 'page',
          in: 'query',
          required: false,
          schema: { type: 'integer', default: 1, minimum: 1 },
          description: 'Número da página'
        },
        {
          name: 'limit',
          in: 'query',
          required: false,
          schema: { type: 'integer', default: 10, minimum: 1 },
          description: 'Quantidade de itens por página'
        }
      ],
      responses: {
        200: {
          description: 'Requisição bem sucedida',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/usuarioListagemResposta' }
            }
          }
        },
        400: {
          description: 'Requisição mal formatada',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 400,
                  message: [
                    { path: 'id', message: 'ID inválido. O ID deve ter 24 caracteres hexadecimais.' }
                  ]
                }
              }
            }
          }
        }
      }
    },

    post: {
      tags: ['Usuários'],
      summary: 'Cria um novo usuário',
      description: `
        #### Caso de Uso
        Permitir que o sistema cadastre um novo usuário.

        #### Objetivo da Funcionalidade
        Criar um novo usuário no sistema com validações de email e senha.

        #### Regras de Negócio Envolvidas
        - Validar obrigatoriedade de nome, email e senha.
        - Verificar se o email já está em uso.
        - Criptografar a senha antes de salvar.

        #### Resultado Esperado
        Retornar os dados do usuário cadastrado (exceto senha), com status 201.
      `,
      requestBody: {
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/usuarioDetalhes' }
          }
        }
      },
      responses: {
        201: {
          description: 'Usuário criado com sucesso',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/usuarioPostResposta' }
            }
          }
        },
        400: {
          description: 'Erro de validação',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 400,
                  message: [
                    "Nome é obrigatório",
                    "Email em formato inválido",
                    "Senha deve ter no mínimo 6 caracteres",
                    "Usuário já cadastrado com este email"
                  ]
                }
              }
            }
          }
        }
      }
    }
  },

  '/usuarios/{id}': {
    put: {
      tags: ['Usuários'],
      summary: 'Atualiza um usuário',
      description: `
        #### Caso de Uso
        Permitir atualização de dados de um usuário existente.

        #### Objetivo da Funcionalidade
        Atualizar informações pessoais de um usuário, mantendo integridade.

        #### Regras de Negócio Envolvidas
        - Verificar existência do usuário.
        - Validar campos atualizados.
        - Impedir duplicidade de email.

        #### Resultado Esperado
        Retornar o usuário atualizado (exceto senha) com status 200.
      `,
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          schema: {
            type: 'string',
            pattern: '^[a-fA-F0-9]{24}$'
          },
          description: 'ID do usuário',
          example: '6855c1eee034fd34a8825acc'
        }
      ],
      requestBody: {
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/usuarioDetalhes' }
          }
        }
      },
      responses: {
        200: {
          description: 'Usuário atualizado com sucesso',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/usuarioPutResposta' }
            }
          }
        },
        400: {
          description: 'Erro de validação',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 400,
                  message: ['Usuário não encontrado!', 'Email já em uso']
                }
              }
            }
          }
        }
      }
    },

    delete: {
      tags: ['Usuários'],
      summary: 'Remove um usuário',
      description: `
        #### Caso de Uso
        Permitir exclusão de um usuário existente.

        #### Regras de Negócio
        - Verificar existência do usuário antes de excluir.

        #### Resultado Esperado
        Retornar status 204 em caso de sucesso.
      `,
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          schema: {
            type: 'string',
            pattern: '^[a-fA-F0-9]{24}$'
          },
          description: 'ID do usuário'
        }
      ],
      responses: {
        204: {
          description: 'Usuário removido com sucesso'
        },
        400: {
          description: 'Erro de validação ou usuário não encontrado',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 400,
                  message: ['Usuário não encontrado!', 'ID inválido']
                }
              }
            }
          }
        }
      }
    }
  }
};

export default usuarioRoutes;
