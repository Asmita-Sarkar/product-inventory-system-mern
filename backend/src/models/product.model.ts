import {
	Table,
	Model,
	Column,
	DataType,
	BelongsToMany,
} from 'sequelize-typescript';
import { ProductAttributes } from '../interface';
import Category from './category.model';
import ProductCategory from './productCategory.model';
@Table({
	timestamps: true,
	tableName: 'products',
	freezeTableName: true,
})
export default class Product extends Model<
	ProductAttributes,
	ProductAttributes
> {
	@Column(DataType.STRING(1024))
	declare name: string;

	@Column(DataType.STRING(1024))
	declare description: string;

	@Column(DataType.INTEGER)
	declare quantity: number;

	@BelongsToMany(() => Category, () => ProductCategory)
	categories!: Category[];
}
