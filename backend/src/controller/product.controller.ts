import { FastifyRequest, FastifyReply } from 'fastify';
import { Op } from 'sequelize';
import { message, statusCodes, Response } from '../utils';
import { models } from '../models';
import { ProductAttributes, TQuery } from '../interface';

const { Product, Category, ProductCategory } = models;

class ProductController {
	async create(req: FastifyRequest, res: FastifyReply) {
		const { name, description, quantity, categories } =
			req.body as ProductAttributes;
		console.log({ name, description, quantity, categories });
		try {
			if (!name || !quantity) {
				return Response.send(res, {
					status: statusCodes.BAD_REQUEST,
					success: false,
					message: 'Name and quantity are required.',
				});
			}

			const existingProduct = await Product.findOne({ where: { name } });
			if (existingProduct) {
				return Response.send(res, {
					status: statusCodes.BAD_REQUEST,
					success: false,
					message: 'Product name already exists.',
				});
			}

			const newProduct = await Product.create({
				name,
				description,
				quantity,
			});

			if (Array.isArray(categories) && categories.length > 0) {
				 const categoryIds = categories.map(Number);
				// optional: verify that categories exist
				const validCategories = await Category.findAll({
					// where: { id: Number(categories) },
					where: { id: { [Op.in]: categoryIds } },
					attributes: ['id'],
				});

				const productCategoryLinks = await validCategories.map((cat) => ({
					productId: newProduct.dataValues.id,
					categoryId: cat.dataValues.id,
				}));

				console.log({ productCategoryLinks });

				await ProductCategory.bulkCreate(productCategoryLinks);
			}

			const createdProduct = await Product.findByPk(newProduct.dataValues.id, {
				include: [
					{
						model: Category,
						as: 'categories',
						attributes: ['id', 'name'],
						through: { attributes: [] },
					},
				],
			});
			return Response.send(res, {
				data: createdProduct,
				status: statusCodes.SUCCESS,
				success: true,
				message: message.PRODUCT_CREATE_SUCCESS,
			});
		} catch (error: any) {
			return Response.send(res, {
				status: statusCodes.BAD_REQUEST,
				success: false,
				message: error.message,
			});
		}
	}
	async fetch(req: FastifyRequest, res: FastifyReply) {
		const { search, page = 1, limit = 10 } = req.query as TQuery;
		const { categories } = req.query as { categories: number[] };
		const offset = (page - 1) * limit;
		try {
			const where: any = {};

			if (search) {
				where.name = {
					[Op.like]: `%${search}%`,
				};
			}

			const include: any = [
				{
					model: Category,
					as: 'categories',
					through: { attributes: [] }, // hide junction table
					attributes: ['id', 'name'],
				},
			];

			if (categories && Array.isArray(categories) && categories.length > 0) {
				include[0].where = {
					id: { [Op.in]: categories.map(Number) },
				};
			}

			const { count, rows } = await Product.findAndCountAll({
				where,
				include,
				offset,
				limit: Number(limit),
				order: [['createdAt', 'DESC']],
				distinct: true,
			});

			return Response.send(res, {
				data: {
					results: rows,
					totalCount: count,
					currentPage: Number(page),
					totalPages: Math.ceil(count / Number(limit)),
				},
				status: statusCodes.SUCCESS,
				success: true,
				message: message.PRODUCT_LIST_SUCCESS,
			});
		} catch (error: any) {
			console.log('ERRRR', error)
			return Response.send(res, {
				status: statusCodes.BAD_REQUEST,
				success: false,
				message: error.message,
			});
		}
	}

	async delete(req: FastifyRequest, res: FastifyReply) {
		try {
			const { id } = req.params as { id: string };
			console.log('Delete product with id:', 	{ id });

			const product = await Product.findByPk(id);

			if (!product) {
				return Response.send(res, {
					status: statusCodes.BAD_REQUEST,
					success: false,
					message: 'Product not found.',
				});
			}

			await ProductCategory.destroy({
				where: { productId: id },
			});

			await product.destroy();

			return Response.send(res, {
				status: statusCodes.SUCCESS,
				success: true,
				message: 'Product deleted successfully.',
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

export default new ProductController();
