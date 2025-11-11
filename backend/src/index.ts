import fastify from 'fastify';
import cors from '@fastify/cors';
import dotenv from 'dotenv';
import routes from './routes';

dotenv.config();

const app = fastify({ logger: true });

app.register(cors, {
	origin: '*',
	exposedHeaders: 'token',
	methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
});

app.get('/', async () => {
	return { message: 'Hello from Fastify!' };
});

app.register(routes);

// Define the port
const port = process.env.PORT ? parseInt(process.env.PORT) : 3000;

// Start the server using Fastify's listen method
const start = async () => {
	try {
		app.listen({ host: '0.0.0.0', port }, (err) => {
			if (err) {
				process.exit(1);
			}
		});
	} catch (err) {
		err;
		process.exit(1);
	}
};

start();
