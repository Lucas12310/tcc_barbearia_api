import express from 'express';
// imports das rotas
import cliente from './ClienteRoutes.js';
import servico from './ServicoRoutes.js';
import agendamento from './AgendamentoRoutes.js'
import relatorio from './RelatorioRoutes.js'
import usuario from './UsuarioRoutes.js'
import auth from './AuthRoutes.js'
//imports swagger:
import swaggerJsDoc from 'swagger-jsdoc';
import swaggerUI from 'swagger-ui-express';
import getSwaggerOptions from '../docs/config/head.js';

// import outros middlewares
import errorHandler from '../middlewares/ResponseHandler.js';
import cors from 'cors';

const routes = (app) => {
    
     const swaggerDocs = swaggerJsDoc(getSwaggerOptions());
     app.use(swaggerUI.serve);
     app.get('/', (req, res, next) => {
         swaggerUI.setup(swaggerDocs)(req, res, next);
     });

    app.use(cors());
    app.use(express.json()); // não esqueça disso se for usar JSON
    app.use(express.text()),
    app.use(
        cliente,
        servico,
        agendamento,
        relatorio,
        usuario,
        auth
    );

    // Middleware de erro (sempre no final)
    app.use(errorHandler);
};

export default routes;
