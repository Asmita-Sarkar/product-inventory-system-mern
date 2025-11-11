import { Table, Model, Column, ForeignKey } from 'sequelize-typescript';
import { ProductCategoryAttributes } from '../interface';
import Product from './product.model';
import Category from './category.model';
@Table({
	timestamps: true,
	tableName: 'product_categories',
	freezeTableName: true,
})
export default class ProductCategory extends Model<
	ProductCategoryAttributes,
	ProductCategoryAttributes
> {
	@ForeignKey(() => Product)
	@Column
	productId!: number;

	@ForeignKey(() => Category)
	@Column
	categoryId!: number;
}
