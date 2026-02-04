//routes
import ClienteRoutes  from "../routes/clientes.js";
import ServicoRoutes from "../routes/servicos.js";
import AgendamentoRoutes from "../routes/agendamentos.js";
import RelatorioRoutes from "../routes/relatorios.js";
import UsuarioRoutes from "../routes/usuarios.js";
import AuthRoutes from "../routes/auth.js";
//schemas
import ClienteSchemas from "../schemas/clientes.js";
import ServicoSchemas from "../schemas/servicos.js";
import AgendamentoSchemas from "../schemas/agendamentos.js";
import RelatorioSchemas from "../schemas/relatorios.js";
import UsuarioSchemas from "../schemas/usuarios.js";
import AuthSchemas from "../schemas/auth.js";

// Função para definir as URLs do servidor dependendo do ambiente
const getServersInCorrectOrder = () => {
  const devUrl = { url: process.env.SWAGGER_DEV_URL || 'http://localhost:3100' };
  const prodUrl = { url: process.env.SWAGGER_PROD_URL || 'http://localhost:3100' };

  if (process.env.NODE_ENV === 'production') return [prodUrl, devUrl];
  else return [devUrl, prodUrl];
};

// Função para obter as opções do Swagger
const getSwaggerOptions = () => {
  return {
    swaggerDefinition: {
      openapi: '3.0.0',
      info: {
        title: 'API Gerenciamento de Barbearia',
        version: '1.0-alpha',
        description: 'Gerenciamento da barbearia The Beard Hair',
        contact: {
          name: 'Lucas Fernandes da Silva',
          email: 'lucas12310@hotmail.com',
        },
      },
      servers: getServersInCorrectOrder(),
      tags: [
        {
          name:'Autenticação',
          description:'Rota para autenticação.'
        },
        {
          name:'Usuários',
          description:'Rota para gerenciamento de usuários'
        },
        {
          name: 'Clientes',
          description: 'Rota para gerenciamento de clientes'
        },
        {
          name: 'Serviços',
          description: 'Rota para gerenciamento de serviços'
        },
        {
          name: 'Agendamentos',
          description: 'Rota para gerenciamento de agendamentos'
        },
        {
          name: 'Relatórios',
          description: 'Rota para gerar os relatórios'
        }
      ],
      paths: {
        ...UsuarioRoutes,
        ...ClienteRoutes,
        ...ServicoRoutes,
        ...AgendamentoRoutes,
        ...RelatorioRoutes,
        ...AuthRoutes
      },
      components: {
        securitySchemes: {
          bearerAuth: {
            type: 'http',
            scheme: 'bearer',
            bearerFormat: 'JWT'
          }
        },
        schemas: {
            ...UsuarioSchemas,
            ...ClienteSchemas,
            ...ServicoSchemas,
            ...AgendamentoSchemas,
            ...RelatorioSchemas,
            ...AuthSchemas
        }
      },
      security: [{
        bearerAuth: []
      }]
    },
    apis: ['./src/routes/*.js']
  };
};

export default getSwaggerOptions;
