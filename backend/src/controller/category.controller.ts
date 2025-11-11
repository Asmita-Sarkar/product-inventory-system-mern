import { FastifyRequest, FastifyReply } from 'fastify';
import { message, statusCodes, Response } from '../utils';
import { models } from '../models';

const { Category } = models;

class CategoryController {
	async fetch(req: FastifyRequest, res: FastifyReply) {
		try {
			const where: any = {};
			const { count, rows } = await Category.findAndCountAll({
				where,
				order: [['createdAt', 'DESC']],
				distinct: true,
			});

			return Response.send(res, {
				data: {
					results: rows,
					totalCount: count,
				},
				status: statusCodes.SUCCESS,
				success: true,
				message: message.PRODUCT_LIST_SUCCESS,
			});
		} catch (error: any) {
			return Response.send(res, {
				status: statusCodes.BAD_REQUEST,
				success: false,
				message: error.message,
			});
		}
	}
}

export default new CategoryController();
