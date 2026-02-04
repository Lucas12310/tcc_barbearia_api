const agendamentoSchemas = {
  agendamentoFiltro: {
  type: 'object',
  properties: {
    id: {
      type: 'string',
      description: 'ID do agendamento',
      example: '6855c1eee034fd34a8825acc'
    },
    cliente_id: {
      type: 'string',
      description: 'ID do cliente',
      example: '6855c1eee034fd34a8825aab'
    },
    status: {
      type: 'string',
      enum: ['agendado', 'atendido', 'desmarcado'],
      description: 'Status do agendamento',
      example: 'agendado'
    },
    horario_inicio: {
      type: 'string',
      format: 'date-time',
      description: 'Data mínima do agendamento (>=)',
      example: '2025-07-01T00:00:00.000Z'
    },
    horario_fim: {
      type: 'string',
      format: 'date-time',
      description: 'Data máxima do agendamento (<=)',
      example: '2025-07-31T23:59:59.000Z'
    }
  }
},

  agendamentoCriacao: {
    type: 'object',
    required: ['cliente_id', 'servico_ids', 'horario_inicio', 'duracao'],
    properties: {
      cliente_id: { type: 'string', description: 'ID do cliente' },
      servico_ids: {
        type: 'array',
        items: { type: 'string' },
        description: 'IDs dos serviços',
      },
      horario_inicio: {
        type: 'string',
        format: 'date-time',
        example: '2025-07-05T08:30:00.000Z',
        description: 'Data e hora de início do agendamento'
      },
      duracao: {
        type: 'number',
        example: 30,
        description: 'Duração em minutos'
      }
    }
  },

  agendamentoAtualizacao: {
    type: 'object',
    properties: {
      cliente_id: { type: 'string' },
      servico_ids: {
        type: 'array',
        items: { type: 'string' }
      },
      horario_inicio: { type: 'string', format: 'date-time' },
      duracao: { type: 'number' },
      status: {
        type: 'string',
        enum: ['agendado', 'atendido', 'desmarcado']
      }
    }
  },

  agendamentoResposta: {
    type: 'object',
    properties: {
      error: { type: 'boolean', example: false },
      code: { type: 'integer', example: 200 },
      message: { type: 'string', example: 'Requisição bem sucedida.' },
      data: {
        type: 'object',
        properties: {
          id: { type: 'string', example: '6855c1eee034fd34a8825acc' },
          cliente_id: { type: 'string', example: '6855c1eee034fd34a8825acc' },
          servico_ids: {
            type: 'array',
            items: { type: 'string' }
          },
          horario_inicio: { type: 'string', format: 'date-time' },
          horario_fim: { type: 'string', format: 'date-time' },
          status: { type: 'string', example: 'agendado' }
        }
      }
    }
  },

  agendamentoListagemResposta: {
    type: 'object',
    properties: {
      error: { type: 'boolean' },
      code: { type: 'integer' },
      message: { type: 'string' },
      data: {
        type: 'object',
        properties: {
          data: {
            type: 'array',
            items: { $ref: '#/components/schemas/agendamentoResposta/properties/data' }
          },
          totalCount: { type: 'integer', example: 1 },
          totalPages: { type: 'integer', example: 1 },
          currentPage: { type: 'integer', example: 1 }
        }
      }
    }
  }
};

export default agendamentoSchemas;
