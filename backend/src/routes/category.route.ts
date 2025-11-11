import { FastifyInstance } from 'fastify';
import { IncomingMessage, Server, ServerResponse } from 'http';
import categoryController from '../controller/category.controller';

const categoryRoutes = async (
    fastify: FastifyInstance<Server, IncomingMessage, ServerResponse>,
) => {
    fastify.route({
        method: 'GET',
        url: '/list',
        handler: categoryController.fetch,
    });
};

export default categoryRoutes;
