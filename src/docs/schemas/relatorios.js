const relatorioSchemas = {
  relatorioResposta: {
    type: 'object',
    properties: {
      error: { type: 'boolean', example: false },
      code: { type: 'integer', example: 200 },
      message: { type: 'string', example: 'Relatório gerado com sucesso.' },
      data: {
        type: 'object',
        properties: {
          quantidadeClientes: {
            type: 'integer',
            example: 15,
            description: 'Número de clientes únicos atendidos no período'
          },
          faturamentoTotal: {
            type: 'number',
            example: 1500.00,
            description: 'Soma total dos valores dos serviços atendidos'
          },
          servicosMaisUsados: {
            type: 'array',
            description: 'Top 5 serviços mais utilizados',
            items: {
              type: 'object',
              properties: {
                nome: { type: 'string', example: 'Corte Masculino' },
                count: { type: 'integer', example: 12 }
              }
            }
          },
          quantidadeServicos: {
            type: 'array',
            description: 'Quantidade total por tipo de serviço',
            items: {
              type: 'object',
              properties: {
                nome: { type: 'string', example: 'Barba' },
                count: { type: 'integer', example: 8 }
              }
            }
          },
          topClientes: {
            type: 'array',
            description: 'Top 5 clientes que mais realizaram agendamentos',
            items: {
              type: 'object',
              properties: {
                clienteId: {
                  type: 'string',
                  example: '6855c1eee034fd34a8825acc'
                },
                nome: {
                  type: 'string',
                  example: 'João da Silva'
                },
                count: {
                  type: 'integer',
                  example: 3
                }
              }
            }
          }
        }
      }
    }
  }
};

export default relatorioSchemas;
