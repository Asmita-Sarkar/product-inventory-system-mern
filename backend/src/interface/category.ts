import { CreationOptional } from 'sequelize';

export interface CategoryAttributes {
	id?: CreationOptional<number>;
	name: string;
	createdAt?: Date;
	updatedAt?: Date;
}
