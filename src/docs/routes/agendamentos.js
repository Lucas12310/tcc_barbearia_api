const agendamentoRoutes = {
  '/agendamentos': {
  get: {
    tags: ['Agendamentos'],
    summary: 'Lista todos os agendamentos',
    description: `
#### Caso de Uso
Listar todos os agendamentos com filtros opcionais por cliente, status e intervalo de datas.

#### Objetivo da Funcionalidade
Permitir ao sistema consultar agendamentos registrados, com suporte a paginação e filtros dinâmicos.

#### Regras de Negócio Envolvidas
- Permitir filtrar por cliente, status, data inicial e final.
- Retornar resultados paginados.

#### Resultado Esperado
Retornar um objeto com metadados da paginação e a lista de agendamentos encontrados.
    `,
    parameters: [
      {
        name: 'id',
        in: 'query',
        required: false,
        schema: {
          type: 'string',
          pattern: '^[a-fA-F0-9]{24}$'
        },
        description: 'ID do agendamento (ObjectId do MongoDB)',
        example: '6855c1eee034fd34a8825acc'
      },
      {
        name: 'cliente_id',
        in: 'query',
        required: false,
        schema: {
          type: 'string',
          pattern: '^[a-fA-F0-9]{24}$'
        },
        description: 'ID do cliente vinculado ao agendamento',
        example: '6855c1eee034fd34a8825aab'
      },
      {
        name: 'status',
        in: 'query',
        required: false,
        schema: {
          type: 'string',
          enum: ['agendado', 'atendido', 'desmarcado']
        },
        description: 'Status do agendamento'
      },
      {
        name: 'horario_inicio',
        in: 'query',
        required: false,
        schema: {
          type: 'string',
          format: 'date-time'
        },
        description: 'Data mínima do agendamento (filtro >=)'
      },
      {
        name: 'horario_fim',
        in: 'query',
        required: false,
        schema: {
          type: 'string',
          format: 'date-time'
        },
        description: 'Data máxima do agendamento (filtro <=)'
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
        description: 'Lista de agendamentos retornada com sucesso',
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/agendamentoListagemResposta' }
          }
        }
      },
      400: {
        description: 'Erro nos filtros',
        content: {
          'application/json': {
            schema: {
              type: 'object',
              example: {
                error: true,
                code: 400,
                message: ['ID inválido']
              }
            }
          }
        }
      }
    }
  },

    post: {
      tags: ['Agendamentos'],
      summary: 'Cria um novo agendamento',
      description: `
#### Caso de Uso
Permitir o agendamento de um serviço para um cliente em uma data e horário definidos.

#### Regras de Negócio Envolvidas
- Validar se o cliente e serviços existem.
- Calcular horário final com base na duração.
- Bloquear conflitos de horários.

#### Resultado Esperado
Retornar os dados do agendamento recém-criado com horário final calculado.
      `,
      requestBody: {
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/agendamentoCriacao' }
          }
        }
      },
      responses: {
        201: {
          description: 'Agendamento criado com sucesso',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/agendamentoResposta' }
            }
          }
        },
        400: {
          description: 'Erro de validação ou conflito de horário',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 400,
                  message: ['Conflito de Horário!']
                }
              }
            }
          }
        }
      }
    }
  },

  '/agendamentos/{id}': {
    put: {
      tags: ['Agendamentos'],
      summary: 'Atualiza um agendamento existente',
      description: `
#### Caso de Uso
Atualizar os dados de um agendamento, alterando serviços ou horário.

#### Regras de Negócio Envolvidas
- Validar dados e calcular novo horário_fim com base na duração.
- Impedir conflitos de horários.

#### Resultado Esperado
Retornar o agendamento atualizado com sucesso.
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
          description: 'ID do agendamento'
        }
      ],
      requestBody: {
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/agendamentoAtualizacao' }
          }
        }
      },
      responses: {
        202: {
          description: 'Agendamento atualizado com sucesso',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/agendamentoResposta' }
            }
          }
        },
        400: {
          description: 'Erro de validação ou conflito de horário',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 400,
                  message: ['Horário em conflito!']
                }
              }
            }
          }
        }
      }
    },

    delete: {
      tags: ['Agendamentos'],
      summary: 'Exclui um agendamento',
      description: `
#### Caso de Uso
Excluir um agendamento específico.

#### Resultado Esperado
Remoção do agendamento ou retorno de erro se não encontrado.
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
          description: 'ID do agendamento'
        }
      ],
      responses: {
        204: {
          description: 'Agendamento excluído com sucesso'
        },
        400: {
          description: 'Erro de validação ou agendamento não encontrado',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 400,
                  message: ['Agendamento não encontrado!']
                }
              }
            }
          }
        }
      }
    }
  }
};

export default agendamentoRoutes;
