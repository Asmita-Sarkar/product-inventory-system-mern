import {
	Table,
	Model,
	Column,
	DataType,
	BelongsToMany,
} from 'sequelize-typescript';
import { CategoryAttributes } from '../interface';
import Product from './product.model';
import ProductCategory from './productCategory.model';
@Table({
	timestamps: true,
	tableName: 'categories',
	freezeTableName: true,
})
export default class Category extends Model<
	CategoryAttributes,
	CategoryAttributes
> {
	@Column(DataType.STRING(1024))
	declare name: string;

	@BelongsToMany(() => Product, () => ProductCategory)
	products!: Product[];
}
