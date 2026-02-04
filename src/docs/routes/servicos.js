const servicoRoutes = {
  '/servicos': {
    get: {
      tags: ['Serviços'],
      summary: 'Lista todos os serviços cadastrados',
      description: 
      `
        #### Caso de Uso
        Permitir que o sistema liste todos os serviços existentes, com suporte a filtros opcionais por parâmetros específicos.

        #### Objetivo da Funcionalidade
        Disponibilizar uma listagem paginada dos serviços cadastrados, incluindo informações detalhadas de cada registro.

        #### Regras de Negócio Envolvidas
        - Permitir filtros por parâmetros definidos, como nome e preço.
        - Retornar uma lista vazia caso não existam serviços cadastrados que atendam aos critérios.

        #### Resultado Esperado
        Retornar um objeto com metadados da paginação e uma lista de serviços contendo dados como nome e preço.
      `,
      parameters: [
        {
          name: 'id',
          in: 'query',
          required: false,
          schema: {
            $ref: '#/components/schemas/servicoFiltro/properties/id'
          },
          description: 'ID do serviço (ObjectId do MongoDB)'
        },
        {
          name: 'nome',
          in: 'query',
          required: false,
          schema: {
            $ref: '#/components/schemas/servicoFiltro/properties/nome'
          },
          description: 'Nome do serviço'
        },
        {
          name: 'preco',
          in: 'query',
          required: false,
          schema: {
            $ref: '#/components/schemas/servicoFiltro/properties/preco'
          },
          description: 'Preço do serviço'
        },
        {
          name: 'ativo',
          in: 'query',
          required: false,
          schema: {
          type: 'boolean',
          enum: [true, false]
          },
          description: 'Filtra serviços por status: true para ativos, false para inativos'
        },
        {
          name: 'page',
          in: 'query',
          required: false,
          schema: {
            type: 'integer',
            default: 1,
            minimum: 1
          },
          description: 'Número da página'
        },
        {
          name: 'limit',
          in: 'query',
          required: false,
          schema: {
            type: 'integer',
            default: 10,
            minimum: 1
          },
          description: 'Quantidade de itens por página'
        }
      ],
      responses: {
        200: {
          description: 'Requisição bem sucedida',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/servicoListagemResposta' }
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
                    {
                      path:'id',
                      message:'ID inválido. O ID deve ter 24 caracteres hexadecimais.'
                    }
                  ]
                }
              }
            }
          }
        }
      }
    },

    post: {
      tags: ['Serviços'],
      summary: 'Cria um novo serviço',
      description:
      `
        #### Caso de Uso
        Permitir que o sistema cadastre um novo serviço com as informações fornecidas.

        #### Objetivo da Funcionalidade
        Inserir um novo serviço no sistema com os dados obrigatórios, garantindo unicidade e integridade dos dados.

        #### Regras de Negócio Envolvidas
        - Validar obrigatoriedade dos campos: nome e preço.
        - Verificar se já existe um serviço com o mesmo nome e preço para evitar duplicidade.

        #### Resultado Esperado
        Retornar os dados do serviço recém-cadastrado com seu identificador único (ID) e status HTTP 201 Created.
      `,
      requestBody: {
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/servicoPost' }
          }
        }
      },
      responses: {
        201: {
          description: 'Serviço criado com sucesso',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/servicoPostResposta' }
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
                    "O nome do serviço é obrigatório",
                    "O preço deve ser um número válido",
                    "Serviço já cadastrado!",
                  ]
                }
              }
            }
          }
        }
      }
    }
  },

  '/servicos/{id}': {
    put: {
      tags: ['Serviços'],
      summary: 'Atualiza um serviço',
      description:
      `
        #### Caso de Uso
        Permitir a atualização dos dados de um serviço previamente cadastrado.

        #### Objetivo da Funcionalidade
        Alterar as informações de um serviço existente, mantendo a consistência e evitando duplicidade.

        #### Regras de Negócio Envolvidas
        - Validar os campos fornecidos.
        - Verificar se o serviço existe antes da atualização.
        - Impedir que dois serviços tenham o mesmo nome e preço.

        #### Resultado Esperado
        Retornar os dados atualizados do serviço com status HTTP 200 OK.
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
          description: 'ID do serviço (ObjectId do MongoDB)',
          example: '6855c1eee034fd34a8825acc'
        }
      ],
      requestBody: {
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/servicoDetalhes' }
          }
        }
      },
      responses: {
        200: {
          description: 'Serviço atualizado com sucesso',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/servicoPutResponse' }
            }
          }
        },
        400: {
          description: 'Erro de validação ou serviço não encontrado',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 400,
                  message: ['Serviço não encontrado!', 'Não é possível alterar o serviço devido já existir este cadastro!',]
                }
              }
            }
          }
        }
      }
    },

    delete: {
      tags: ['Serviços'],
      summary: 'Deleta um serviço',
      description:
      `
        #### Caso de Uso
        Permitir a exclusão de um serviço com base no seu identificador.

        #### Objetivo da Funcionalidade
        Remover o registro de um serviço existente do sistema.

        #### Regras de Negócio Envolvidas
        - Verificar se o serviço existe antes da exclusão.

        #### Resultado Esperado
        Retornar status HTTP 204 No Content em caso de sucesso.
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
          description: 'ID do serviço (ObjectId do MongoDB)',
          example: '6855c1eee034fd34a8825acc'
        }
      ],
      responses: {
        204: {
          description: 'Serviço deletado com sucesso'
        },
        400: {
          description: 'Erro de validação ou serviço não encontrado',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 400,
                  message: ['Serviço não encontrado!', 'ID inválido']
                }
              }
            }
          }
        }
      }
    }
  }
};

export default servicoRoutes;
