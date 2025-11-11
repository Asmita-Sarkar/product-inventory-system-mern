import { FastifyInstance } from 'fastify';
import { IncomingMessage, Server, ServerResponse } from 'http';
import productController from '../controller/product.controller';

const productRoutes = async (
	fastify: FastifyInstance<Server, IncomingMessage, ServerResponse>,
) => {
	fastify.route({
		method: 'GET',
		url: '/list',
		handler: productController.fetch,
	});

	fastify.route({
		method: 'POST',
		url: '/create',
		handler: productController.create,
	});

	fastify.route({
		method: 'DELETE',
		url: '/delete/:id',
		handler: productController.delete,
	});
};

export default productRoutes;
