const relatorioRoutes = {
  '/relatorios': {
    get: {
      tags: ['Relatórios'],
      summary: 'Gera um relatório estatístico dos agendamentos',
      description: `
#### Caso de Uso
Consultar indicadores e estatísticas com base em agendamentos realizados dentro de um intervalo de datas.

#### Objetivo da Funcionalidade
Fornecer dados gerenciais como faturamento, serviços mais utilizados e clientes mais frequentes.

#### Regras de Negócio Envolvidas
- Considera apenas agendamentos com status **"atendido"**.
- Filtra por intervalo de datas (data_inicio e data_fim).
- O horário final da data_fim é ajustado para o fim do dia automaticamente.

#### Resultado Esperado
Retornar um objeto com os indicadores: faturamento total, quantidade de clientes, serviços mais utilizados e top 5 clientes.
      `,
      parameters: [
        {
          name: 'data_inicio',
          in: 'query',
          required: true,
          schema: {
            type: 'string',
            format: 'date-time'
          },
          description: 'Data inicial do período a ser analisado',
          example: '2025-07-01'
        },
        {
          name: 'data_fim',
          in: 'query',
          required: true,
          schema: {
            type: 'string',
            format: 'date-time'
          },
          description: 'Data final do período a ser analisado',
          example: '2025-07-31'
        }
      ],
      responses: {
        200: {
          description: 'Relatório gerado com sucesso',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/relatorioResposta' }
            }
          }
        },
        400: {
          description: 'Erro na requisição (filtros inválidos)',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 400,
                  message: ['Parâmetros de data inválidos']
                }
              }
            }
          }
        }
      }
    }
  }
};

export default relatorioRoutes;
