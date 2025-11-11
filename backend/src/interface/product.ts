import { Model } from 'sequelize';

export interface ProductAttributes {
	id?: number;
	name: string;
	description?: string;
	quantity: number;
	categories?: number[]; // category IDs when creating product
	createdAt?: Date;
	updatedAt?: Date;
}

export type ProductInstance = Model<ProductAttributes, ProductAttributes>;
