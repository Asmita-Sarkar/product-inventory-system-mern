import { FastifyInstance } from 'fastify';
import { IncomingMessage, Server, ServerResponse } from 'http';
import productRoutes from './product.route';
import categoryRoutes from './category.route';

const routes = async (
	fastify: FastifyInstance<Server, IncomingMessage, ServerResponse>,
) => {
	fastify.register(productRoutes, {
		prefix: '/api/product',
	});
	fastify.register(categoryRoutes, {
		prefix: '/api/category',
	})
};

export default routes;
