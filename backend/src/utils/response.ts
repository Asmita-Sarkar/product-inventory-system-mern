import { FastifyReply } from 'fastify';

interface ResponseModel {
	success?: boolean;
	status: number;
	error?: string;
	data?: any;
	message?: string;
	token?: string;
}

export class Response {
	static send(res: FastifyReply, response: ResponseModel) {
		res.code(response.status).send(response);
	}
}

export const statusCodes = {
	SUCCESS: 200,
	INTERNAL_SERVER_ERR: 500,
	BAD_REQUEST: 400,
	FORBIDDEN: 403,
	UNAUTHORIZED: 401,
};

export const message = {
	PRODUCT_CREATE_SUCCESS: 'Product created successfully',
	PRODUCT_LIST_SUCCESS: 'Product list fetch successfully',
	PRODUCT_DELETE_SUCCESS: 'Product deleted successfully',
};
