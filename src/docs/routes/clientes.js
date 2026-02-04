const clienteRoutes = {
  '/clientes': {
    get: {
      tags: ['Clientes'],
      summary: 'Lista todos os clientes cadastrados',
      description: 
      `
        #### Caso de Uso
        Permitir que o sistema liste todos os clientes existentes, com suporte a filtros opcionais por parâmetros específicos.

        #### Objetivo da Funcionalidade
        Disponibilizar uma listagem paginada dos clientes cadastrados, incluindo informações detalhadas de cada registro.

        #### Regras de Negócio Envolvidas
        - Permitir filtros por parâmetros definidos, como nome, telefone, etc.
        - Retornar uma lista vazia caso não existam clientes cadastrados que atendam aos critérios.

        #### Resultado Esperado
        Retornar um objeto com metadados da paginação e uma lista de clientes contendo dados como nome, telefone e observações.
      `,
      parameters: [
        {
          name: 'id',
          in: 'query',
          required: false,
          schema: {
            $ref: '#/components/schemas/clienteFiltro/properties/id'
          },
          description: 'ID do cliente (ObjectId do MongoDB)'
        },
        {
          name: 'nome',
          in: 'query',
          required: false,
          schema: {
            $ref: '#/components/schemas/clienteFiltro/properties/nome'
          },
          description: 'Nome do cliente'
        },
        {
          name: 'telefone',
          in: 'query',
          required: false,
          schema: {
            $ref: '#/components/schemas/clienteFiltro/properties/telefone'
          },
          description: 'Telefone do cliente'
        },
        {
          name: 'ativo',
          in: 'query',
          required: false,
          schema: {
          type: 'boolean',
          enum: [true, false]
          },
          description: 'Filtra clientes por status: true para ativos, false para inativos'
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
              schema: { $ref: '#/components/schemas/clienteListagemResposta' }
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
                  message: ['ID inválido. O ID deve ter 24 caracteres hexadecimais.']
                }
              }
            }
          }
        }
      }
    },

    post: {
      tags: ['Clientes'],
      summary: 'Cria um novo cliente',
      description:
      `
        #### Caso de Uso
        Permitir que o sistema cadastre um novo cliente com as informações fornecidas.

        #### Objetivo da Funcionalidade
        Inserir um novo registro de cliente no sistema com os dados obrigatórios, garantindo unicidade e integridade dos dados.

        #### Regras de Negócio Envolvidas
        - Validar obrigatoriedade dos campos: nome e telefone.
        - Verificar se o telefone já está cadastrado para evitar duplicidade.
        - Permitir o cadastro de observações como campo opcional.

        #### Resultado Esperado
        Retornar os dados do cliente recém-cadastrado com seu identificador único (ID) e status HTTP 201 Created.
      `,
      requestBody: {
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/clienteDetalhes' }
          }
        }
      },
      responses: {
        201: {
          description: 'Cliente criado com sucesso',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/clientePostResposta' }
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
                    "Telefone deve conter apenas números",
                    "Telefone deve ter 10 ou 11 dígitos"
                  ]
                }
              }
            }
          }
        }
      }
    }
  },

  '/clientes/{id}': {
    put: {
      tags: ['Clientes'],
      summary: 'Atualiza um cliente',
      description:
      `
        #### Caso de Uso
        Permitir a atualização dos dados de um cliente previamente cadastrado.

        #### Objetivo da Funcionalidade
        Alterar as informações de um cliente existente, mantendo a consistência dos dados e o histórico de integridade.

        #### Regras de Negócio Envolvidas
        - Verificar se o cliente existe antes de atualizar.
        - Validar os campos obrigatórios no corpo da requisição.
        - Impedir alteração para um telefone já utilizado por outro cliente.

        #### Resultado Esperado
        Retornar os dados atualizados do cliente com status HTTP 200 OK, ou erro caso o cliente não seja encontrado.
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
          description: 'ID do cliente (ObjectId do MongoDB)',
          example: '6855c1eee034fd34a8825acc'
        }
      ],
      requestBody: {
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/clienteDetalhes' }
          }
        }
      },
      responses: {
        202: {
          description: 'Cliente atualizado com sucesso',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/clientePutResponse' }
            }
          }
        },
        400: {
          description: 'Erro de validação ou cliente não encontrado',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 400,
                  message: ['Cliente não encontrado!', 'Telefone inválido']
                }
              }
            }
          }
        }
      }
    },

    delete: {
      tags: ['Clientes'],
      summary: 'Deleta um cliente',
      description:
      `
        #### Caso de Uso
        Permitir a exclusão de um cliente específico com base no seu identificador.

        #### Objetivo da Funcionalidade
        Remover do sistema o registro de um cliente existente, liberando possíveis vínculos futuros com o mesmo telefone ou nome.

        #### Regras de Negócio Envolvidas
        - Verificar se o cliente existe antes de excluir.
        - Impedir a exclusão caso o cliente esteja vinculado a agendamentos existentes (dependendo das regras do sistema).

        #### Resultado Esperado
        Retornar status HTTP 204 No Content em caso de sucesso, ou erro apropriado caso o cliente não seja encontrado ou não possa ser excluído.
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
          description: 'ID do cliente (ObjectId do MongoDB)',
          example: '6855c1eee034fd34a8825acc'
        }
      ],
      responses: {
        204: {
          description: 'Cliente deletado com sucesso'
        },
        400: {
          description: 'Erro de validação ou cliente não encontrado',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 400,
                  message: ['Cliente não encontrado!', 'ID inválido']
                }
              }
            }
          }
        }
      }
    }
  }
};

export default clienteRoutes ;
